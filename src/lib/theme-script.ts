import { palettes, defaultPaletteId } from "@/lib/palettes";

/**
 * Inline script injected before hydration so the previously-selected palette
 * (read from localStorage) applies before first paint — avoids a flash of
 * the default theme on reload. Mirrors the apply logic in PaletteContext.
 */
export function getThemeInitScript(): string {
  const data = palettes.map((p) => ({ id: p.id, mode: p.mode, colors: p.colors }));
  return `(function(){try{
    var palettes=${JSON.stringify(data)};
    var stored=localStorage.getItem("vancsur-palette");
    var palette=palettes.find(function(p){return p.id===stored;})||palettes.find(function(p){return p.id==="${defaultPaletteId}";});
    if(!palette)return;
    var root=document.documentElement;
    for(var key in palette.colors){
      var cssVar="--"+key.replace(/([A-Z])/g,"-$1").toLowerCase();
      root.style.setProperty(cssVar,palette.colors[key]);
    }
    if(palette.mode==="dark")root.classList.add("dark");
  }catch(e){}})();`;
}
