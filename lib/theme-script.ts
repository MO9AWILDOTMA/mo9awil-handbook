/** Runs before first paint so a stored dark theme never flashes light. Light is the default. */
export const themeScript = `try{var t=localStorage.getItem("mo9awil-theme");if(t==="dark"||t==="light")document.documentElement.dataset.theme=t}catch(e){}`;
