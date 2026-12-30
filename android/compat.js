(function(){
 if(!Element.prototype.replaceChildren)Element.prototype.replaceChildren=function(){while(this.firstChild)this.removeChild(this.firstChild);this.append.apply(this,arguments)}
 if(!HTMLFormElement.prototype.requestSubmit)HTMLFormElement.prototype.requestSubmit=function(){if(this.reportValidity())this.dispatchEvent(new Event('submit',{cancelable:true,bubbles:true}))}
 if(window.MediaQueryList&&!MediaQueryList.prototype.addEventListener)MediaQueryList.prototype.addEventListener=function(n,fn){if(n==='change')this.addListener(fn)}
 if(window.MediaQueryList&&!MediaQueryList.prototype.removeEventListener)MediaQueryList.prototype.removeEventListener=function(n,fn){if(n==='change')this.removeListener(fn)}
 if(!window.ResizeObserver)window.ResizeObserver=function(fn){var el;function run(){if(el&&document.body.contains(el))fn([{target:el,contentRect:el.getBoundingClientRect()}]);else window.removeEventListener("resize",run)}this.observe=function(e){el=e;window.addEventListener("resize",run);requestAnimationFrame(run)};this.disconnect=this.unobserve=function(){el=null;window.removeEventListener("resize",run)}}
 if(!window.structuredClone)window.structuredClone=function(data){return JSON.parse(JSON.stringify(data))}
 if(!window.requestIdleCallback)window.requestIdleCallback=function(cb){return setTimeout(function(){cb({didTimeout:false,timeRemaining:function(){return 10}})},10)}
})();
