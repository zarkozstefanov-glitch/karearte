export type Theme = "day" | "night";

/** Day from sunrise to sunset in Sofia (computed for the date, NOAA approximation): in winter night
 *  falls around 17:00, in summer after 20:00. Independent of the visitor's own timezone. */
const SUN_JS = `var y=new Date(Date.UTC(n.getUTCFullYear(),0,1)),d=Math.floor((n-y)/864e5),g=2*Math.PI/365*d,r=Math.PI/180,la=42.6977*r,lo=23.3219,dc=0.006918-0.399912*Math.cos(g)+0.070257*Math.sin(g)-0.006758*Math.cos(2*g)+0.000907*Math.sin(2*g)-0.002697*Math.cos(3*g)+0.00148*Math.sin(3*g),eq=229.18*(0.000075+0.001868*Math.cos(g)-0.032077*Math.sin(g)-0.014615*Math.cos(2*g)-0.040849*Math.sin(2*g)),ha=Math.acos(Math.cos(90.833*r)/(Math.cos(la)*Math.cos(dc))-Math.tan(la)*Math.tan(dc))/r,m=n.getUTCHours()*60+n.getUTCMinutes();return m>=720-4*(lo+ha)-eq&&m<720-4*(lo-ha)-eq?'day':'night'`;

/** Runs inline in <head> before paint: day/night by the sun in Sofia. */
export const themeInitScript = `(function(){var d=document.documentElement,t;try{t=(function(n){${SUN_JS}})(new Date())}catch(e){t='night'}d.dataset.theme=t;try{var p=location.pathname,home=p==='/'||p==='/en'||p==='/en/';var m=document.querySelector('meta[name=theme-color]');if(m)m.content=home?(t==='day'?'#F5EACE':'#202338'):(t==='day'?'#FFF3D1':'#0E1430')}catch(e){}})();`;

const sun = new Function("n", SUN_JS) as (n: Date) => Theme;

/** The theme the sun says right now in Sofia. */
export function sofiaTheme(now = new Date()): Theme {
  return sun(now);
}

export function setTheme(t: Theme, _remember = false) {
  document.documentElement.dataset.theme = t;
  syncBarColor();
  window.dispatchEvent(new CustomEvent("ka-theme", { detail: t }));
}

export function currentTheme(): Theme {
  return (document.documentElement.dataset.theme as Theme) || "night";
}

/** Colour of what is at the very top of the screen: the hero photo's top edge while the home page is
 *  at the top, the page background otherwise. Phones tint the status-bar area with it (theme-color),
 *  so nothing different shows above the (transparent) header. */
const BAR = { top: { day: "#F5EACE", night: "#202338" }, bg: { day: "#FFF3D1", night: "#0E1430" } };
export function syncBarColor() {
  const m = document.querySelector<HTMLMetaElement>("meta[name=theme-color]");
  if (!m) return;
  const t = currentTheme();
  const atHero = !!document.querySelector(".hero") && window.scrollY < 24;
  const c = atHero ? BAR.top[t] : BAR.bg[t];
  if (m.content !== c) m.content = c;
}
