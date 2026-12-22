function __vite__mapDeps(indexes) {
  if (!__vite__mapDeps.viteFileDeps) {
    __vite__mapDeps.viteFileDeps = ["_astro/mermaid.core.CQ5sBxt9.js","_astro/index.Ca4N0puG.js"]
  }
  return indexes.map((i) => __vite__mapDeps.viteFileDeps[i])
}
import{i as f,_ as y}from"./index.Ca4N0puG.js";const r=(...t)=>console.log("[astro-mermaid]",...t),h=(...t)=>console.error("[astro-mermaid]",...t),p=()=>document.querySelectorAll("pre.mermaid").length>0;let s=null;async function k(){return s||(r("Loading mermaid.js..."),s=y(()=>import("./mermaid.core.CQ5sBxt9.js").then(t=>t.br),__vite__mapDeps([0,1])).then(async({default:t})=>{const a=[];if(a&&a.length>0){r("Registering",a.length,"icon packs");const o=a.map(e=>e.icons?{name:e.name,icons:e.icons}:{name:e.name,loader:()=>fetch(e.url).then(d=>d.json())});await t.registerIconPacks(o)}return t}).catch(t=>{throw h("Failed to load mermaid:",t),s=null,t}),s)}const c={startOnLoad:!1,theme:"default"},v={light:"default",dark:"dark"};async function l(){r("Initializing mermaid diagrams...");const t=document.querySelectorAll("pre.mermaid");if(r("Found",t.length,"mermaid diagrams"),t.length===0)return;const a=await k();let o=c.theme;{const e=document.documentElement.getAttribute("data-theme"),d=document.body.getAttribute("data-theme");o=v[e||d]||c.theme,r("Using theme:",o,"from",e?"html":"body")}a.initialize({...c,theme:o,gitGraph:{mainBranchName:"main",showCommitLabel:!0,showBranches:!0,rotateCommitLabel:!0}});for(const e of t){if(e.hasAttribute("data-processed"))continue;e.hasAttribute("data-diagram")||e.setAttribute("data-diagram",e.textContent||"");const d=e.getAttribute("data-diagram")||"",n="mermaid-"+Math.random().toString(36).slice(2,11);r("Rendering diagram:",n);try{const m=document.getElementById(n);m&&m.remove();const{svg:i}=await a.render(n,d);e.innerHTML=i,e.setAttribute("data-processed","true"),r("Successfully rendered diagram:",n)}catch(m){h("Mermaid rendering error for diagram:",n,m);const i=document.createElement("div");i.style.cssText="color: red; padding: 1rem; border: 1px solid red; border-radius: 0.5rem;";const u=document.createElement("strong");u.textContent="Error rendering diagram:";const g=document.createElement("span");g.textContent=" "+(m.message||"Unknown error"),i.appendChild(u),i.appendChild(g),e.textContent="",e.appendChild(i),e.setAttribute("data-processed","true")}}}p()?(r("Mermaid diagrams detected on initial load"),l()):r("No mermaid diagrams found on initial load");{const t=new MutationObserver(a=>{for(const o of a)o.type==="attributes"&&o.attributeName==="data-theme"&&(document.querySelectorAll("pre.mermaid[data-processed]").forEach(e=>{e.removeAttribute("data-processed")}),l())});t.observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme"]}),t.observe(document.body,{attributes:!0,attributeFilter:["data-theme"]})}document.addEventListener("astro:after-swap",()=>{r("View transition detected"),p()&&l()});const b=document.createElement("style");b.textContent=`
            /* Prevent layout shifts by setting minimum height */
            pre.mermaid {
              display: flex;
              justify-content: center;
              align-items: center;
              margin: 2rem 0;
              padding: 1rem;
              background-color: transparent;
              border: none;
              overflow: auto;
              min-height: 200px; /* Prevent layout shift */
              position: relative;
            }
            
            /* Loading state with skeleton loader */
            pre.mermaid:not([data-processed]) {
              background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
              background-size: 200% 100%;
              animation: shimmer 1.5s infinite;
            }
            
            /* Dark mode skeleton loader */
            [data-theme="dark"] pre.mermaid:not([data-processed]) {
              background: linear-gradient(90deg, #2a2a2a 25%, #3a3a3a 50%, #2a2a2a 75%);
              background-size: 200% 100%;
            }
            
            @keyframes shimmer {
              0% {
                background-position: -200% 0;
              }
              100% {
                background-position: 200% 0;
              }
            }
            
            /* Show processed diagrams with smooth transition */
            pre.mermaid[data-processed] {
              animation: none;
              background: transparent;
              min-height: auto; /* Allow natural height after render */
            }
            
            /* Ensure responsive sizing for mermaid SVGs */
            pre.mermaid svg {
              max-width: 100%;
              height: auto;
            }
            
            /* Optional: Add subtle background for better visibility */
            @media (prefers-color-scheme: dark) {
              pre.mermaid[data-processed] {
                background-color: rgba(255, 255, 255, 0.02);
                border-radius: 0.5rem;
              }
            }
            
            @media (prefers-color-scheme: light) {
              pre.mermaid[data-processed] {
                background-color: rgba(0, 0, 0, 0.02);
                border-radius: 0.5rem;
              }
            }
            
            /* Respect user's color scheme preference */
            [data-theme="dark"] pre.mermaid[data-processed] {
              background-color: rgba(255, 255, 255, 0.02);
              border-radius: 0.5rem;
            }
            
            [data-theme="light"] pre.mermaid[data-processed] {
              background-color: rgba(0, 0, 0, 0.02);
              border-radius: 0.5rem;
            }
          `;document.head.appendChild(b);f();
