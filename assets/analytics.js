/* Optional GA4 statistics. No Google requests before affirmative consent. */
(function () {
  "use strict";
  var id = "G-LRB1ZFTBHG", key = "fm-analytics-consent-v1", active = false;
  var en = document.documentElement.lang.toLowerCase().indexOf("en") === 0;
  var copy = en ? {
    heading:"Optional analytics", info:"This site uses optional Google Analytics cookies to measure visits and content engagement. Google processes usage and device information, approximate location and interaction data; data may be processed outside your country. No advertising personalization is enabled. You can decline or change your choice at any time. Declining does not limit access.",
    accept:"Accept analytics", reject:"Decline analytics", settings:"Privacy / analytics", google:"How Google uses data"
  } : {
    heading:"Estatísticas opcionais", info:"Este site usa cookies opcionais do Google Analytics para medir visitas e interesse pelo conteúdo. O Google processa dados de uso, dispositivo, localização aproximada e interações; os dados podem ser tratados fora do seu país. Não habilitamos personalização de publicidade. Você pode recusar ou mudar sua escolha a qualquer momento, sem limitar o acesso.",
    accept:"Aceitar estatísticas", reject:"Recusar estatísticas", settings:"Privacidade / estatísticas", google:"Como o Google usa os dados"
  };
  function read(){try{return localStorage.getItem(key);}catch(e){return null;}}
  function save(v){try{localStorage.setItem(key,v);return true;}catch(e){return false;}}
  function load(){
    if(active)return;
    active=true;
    window["ga-disable-"+id]=false;
    window.dataLayer=window.dataLayer||[];
    window.gtag=function(){window.dataLayer.push(arguments);};
    window.gtag("consent","default",{analytics_storage:"denied",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied"});
    window.gtag("consent","update",{analytics_storage:"granted",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied"});
    window.gtag("js",new Date());
    var ref="";
    try{if(document.referrer){var u=new URL(document.referrer);ref=u.origin+(u.origin===location.origin?u.pathname:"/");}}catch(e){}
    window.gtag("config",id,{allow_google_signals:false,allow_ad_personalization_signals:false,page_location:location.origin+location.pathname,page_referrer:ref});
    var s=document.createElement("script");
    s.async=true;s.src="https://www.googletagmanager.com/gtag/js?id="+id;document.head.appendChild(s);
    trackProfessionalEvents();
  }
  function trackProfessionalEvents(){
    function emit(name,params){
      if(!active || read()!=="granted" || window["ga-disable-"+id])return;
      window.gtag("event",name,params);
    }
    var page=location.pathname;
    var lang=en?"en":"pt-BR";
    if(/^\/(?:artigos|en\/insights)\/(?!index\.html$)[a-z0-9-]+\.html$/.test(page)){
      emit("article_view",{content_language:lang,article_slug:page.split("/").pop().replace(/\.html$/,"")});
    }
    function onLink(e){
      if(e.defaultPrevented || (e.type==="auxclick" && e.button!==1))return;
      var target=e.target;
      var a=target && target.closest ? target.closest("a[href]") : null;
      if(!a)return;
      var u;try{u=new URL(a.href,location.href);}catch(err){return;}
      if(u.origin===location.origin && /^\/documents\/cv-(pt|en)\.pdf$/i.test(u.pathname)){
        emit("cv_download",{content_language:lang,cv_language:/cv-en\.pdf$/i.test(u.pathname)?"en":"pt-BR"});
      }else if(u.protocol==="https:" && /^(?:www\.)?linkedin\.com$/i.test(u.hostname) && /^\/in\/fredericomattoso\/?$/i.test(u.pathname)){
        emit("linkedin_click",{content_language:lang,contact_placement:a.closest("#contact")?"contact_section":"other"});
      }else if(u.protocol==="mailto:" || u.protocol==="tel:" || (u.protocol==="https:" && /^(?:wa\.me|api\.whatsapp\.com)$/i.test(u.hostname))){
        emit("contact_click",{content_language:lang,contact_channel:u.protocol==="mailto:"?"email":u.protocol==="tel:"?"phone":"whatsapp"});
      }
    }
    document.addEventListener("click",onLink);
    document.addEventListener("auxclick",onLink);
  }
  function clearCookies(){
    document.cookie.split(";").forEach(function(c){
      var n=c.split("=")[0].trim();
      if(/^_ga(?:_|$)|^_gid$|^_gat(?:_|$)/.test(n)){
        document.cookie=n+"=; Max-Age=0; path=/; SameSite=Lax; Secure";
        document.cookie=n+"=; Max-Age=0; path=/; domain=fredericomattoso.com; SameSite=Lax; Secure";
      }
    });
  }
  function makeButton(label,fn){var b=document.createElement("button");b.type="button";b.textContent=label;b.style.cssText="padding:9px 13px;border:1px solid #96b9e9;border-radius:5px;background:#162b3f;color:#fff;font:inherit;cursor:pointer";b.addEventListener("click",fn);return b;}
  function show(){
    if(document.getElementById("fm-analytics-panel"))return;
    var p=document.createElement("section");p.id="fm-analytics-panel";p.setAttribute("role","region");p.setAttribute("aria-label",copy.heading);
    p.style.cssText="position:fixed;bottom:12px;left:12px;right:12px;max-width:660px;margin:auto;z-index:1000;padding:16px 20px;background:#0a1e2f;color:#f3f1ec;border:1px solid #96b9e9;border-radius:10px;box-shadow:0 4px 24px #0007;font:14px/1.5 system-ui,sans-serif;max-height:70vh;overflow:auto";
    var h=document.createElement("strong");h.textContent=copy.heading;p.appendChild(h);
    var t=document.createElement("p");t.textContent=copy.info;t.style.margin="8px 0";p.appendChild(t);
    var a=document.createElement("a");a.href="https://policies.google.com/technologies/partner-sites";a.target="_blank";a.rel="noopener noreferrer";a.textContent=copy.google;a.style.color="#96b9e9";p.appendChild(a);
    var buttons=document.createElement("div");buttons.style.cssText="display:flex;gap:10px;flex-wrap:wrap;margin-top:12px";
    buttons.appendChild(makeButton(copy.reject,function(){save("denied");window["ga-disable-"+id]=true;clearCookies();p.remove();if(active)location.reload();}));
    buttons.appendChild(makeButton(copy.accept,function(){save("granted");p.remove();load();}));
    p.appendChild(buttons);document.body.appendChild(p);
  }
  var host=document.querySelector("footer .wrap")||document.querySelector("footer")||document.body;
  var settings=makeButton(copy.settings,show);settings.style.cssText="background:transparent;border:0;padding:0;color:#96b9e9;text-decoration:underline;cursor:pointer;font:inherit";host.appendChild(settings);
  var choice=read();
  if(choice==="granted")load();else if(choice!=="denied")show();
})();
