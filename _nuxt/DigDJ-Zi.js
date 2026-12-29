import{Qt as e}from"./C5iFnudI.js";import{$n as t,D as n,E as r,On as i,Pt as a,Yt as o,Zn as s,_ as c,b as l,bt as u,ct as d,et as f,g as p,k as m,mt as h,o as g,qt as _,tr as v,v as y,vn as b,wt as ee,xt as x,y as S,z as C}from"./DVRkMeDb.js";import{_ as w,w as T}from"./Cx1ACnK3.js";import{t as E}from"./tsHNhugn.js";import{n as D}from"./CO5pi1l3.js";import{t as te}from"#entry";import{t as O}from"./DGLVZK9b.js";import{n as ne,t as re}from"./S2nq86oZ.js";import{h as k,n as A}from"./DZ8xIbyu.js";import{t as j}from"./DxBl0Cx2.js";import{n as M}from"./a1HKWohs.js";import{r as N,t as P}from"./Btzn73TX.js";import{S as F,a as I,i as L,n as R,r as z,t as B}from"./BZdlYzVk.js";import{t as V}from"./DoYeOoKn.js";import{t as H}from"./DNbDyYJt.js";import{t as U}from"./CUkZqU-W.js";var W=O(`arrow-right`,[[`path`,{d:`M5 12h14`,key:`1ays0h`}],[`path`,{d:`m12 5 7 7-7 7`,key:`xquz4c`}]]),G=O(`lock`,[[`rect`,{width:`18`,height:`11`,x:`3`,y:`11`,rx:`2`,ry:`2`,key:`1w4ew1`}],[`path`,{d:`M7 11V7a5 5 0 0 1 10 0v4`,key:`fwvmzm`}]]),K=O(`shield-check`,[[`path`,{d:`M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z`,key:`oel41y`}],[`path`,{d:`m9 12 2 2 4-4`,key:`dzmm74`}]]),q=m({__name:`DialogTrigger`,props:{asChild:{type:Boolean,required:!1},as:{type:null,required:!1,default:`button`}},setup(e){let t=e,n=F(),{forwardRef:r,currentElement:a}=N();return n.contentId||=M(void 0,`reka-dialog-content`),d(()=>{n.triggerElement.value=a.value}),(a,o)=>(h(),y(i(P),f(t,{ref:i(r),type:e.as===`button`?`button`:void 0,"aria-haspopup":`dialog`,"aria-expanded":i(n).open.value||!1,"aria-controls":i(n).open.value?i(n).contentId:void 0,"data-state":i(n).open.value?`open`:`closed`,onClick:i(n).onOpenToggle}),{default:_(()=>[x(a.$slots,`default`)]),_:3},16,[`type`,`aria-expanded`,`aria-controls`,`data-state`,`onClick`]))}}),J=m({__name:`DialogTrigger`,props:{asChild:{type:Boolean},as:{}},setup(e){let n=e;return(e,r)=>(h(),y(i(q),t(C(n)),{default:_(()=>[x(e.$slots,`default`)]),_:3},16))}}),Y={class:`max-h-[60vh] overflow-y-auto px-1 mt-4`},X=[`innerHTML`],ie=m({__name:`Modal`,props:{htmlContent:{type:String,default:``},title:{type:String,default:``},description:{type:String,default:``}},setup(e,{expose:t}){let a=b(!1);return t({toggleModal:e=>{a.value=e===void 0?!a.value:e}}),(t,o)=>(h(),y(i(I),{open:a.value,"onUpdate:open":o[0]||=e=>a.value=e},{default:_(()=>[n(i(J),{"as-child":``},{default:_(()=>[x(t.$slots,`button`)]),_:3}),n(i(L),null,{default:_(()=>[n(i(R),null,{default:_(()=>[n(i(B),null,{default:_(()=>[r(v(e.title),1)]),_:1}),n(i(z),null,{default:_(()=>[r(v(e.description),1)]),_:1})]),_:1}),c(`div`,Y,[e.htmlContent?(h(),l(`div`,{key:0,innerHTML:e.htmlContent,class:`prose max-w-none`},null,8,X)):S(``,!0),x(t.$slots,`default`)])]),_:3})]),_:3},8,[`open`]))}}),ae=`<section>
    <h2>1. Information I Collect</h2>
    <p>I collect information to provide and improve my services, communicate with you, and understand how my website is used. The types of information I collect include:</p>
    
    <h3>Personal Information You Voluntarily Provide</h3>
    <ul>
      <li><strong>Newsletter Subscription:</strong> I collect your email address. You may also provide your name.</li>
      <li><strong>Blog Comments:</strong> I collect your name, email address, comment content, and optionally your website URL.</li>
      <li><strong>Contact Forms/Direct Communication:</strong> I collect your name, email address, and message content.</li>
    </ul>

    <h3>Automatically Collected Information (Usage Data)</h3>
    <ul>
      <li>IP address</li>
      <li>Browser type and version</li>
      <li>Operating system</li>
      <li>Referring and exit pages</li>
      <li>Dates and times of access</li>
      <li>Time spent on pages</li>
      <li>Clickstream data</li>
    </ul>
  </section>

  <section>
    <h2>2. How I Use Your Information</h2>
    <ul>
      <li>To provide and maintain the website</li>
      <li>To send newsletter updates</li>
      <li>To enable blog commenting</li>
      <li>To respond to inquiries</li>
      <li>To improve the website and content</li>
      <li>To protect against fraud and enforce terms</li>
    </ul>
  </section>

  <section>
    <h2>3. Sharing Your Information</h2>
    <p>I do not sell, rent, or trade your personal information. I may share it only in the following cases:</p>
    <ul>
      <li><strong>With Service Providers:</strong> For website operation, email marketing, and analytics.</li>
      <li><strong>For Legal Reasons:</strong> To comply with law, protect rights, investigate wrongdoing, or ensure safety.</li>
      <li><strong>With Your Consent:</strong> Only for purposes you explicitly agree to.</li>
    </ul>
  </section>

  <section>
    <h2>4. Data Retention</h2>
    <p>I retain data only as long as needed for the purpose it was collected, or for legal/reporting reasons:</p>
    <ul>
      <li><strong>Newsletter:</strong> Retained until you unsubscribe.</li>
      <li><strong>Blog Comments:</strong> May be kept indefinitely unless removal is requested.</li>
      <li><strong>Contact Submissions:</strong> Retained for a reasonable response window.</li>
      <li><strong>Usage Data:</strong> Typically retained briefly for analytics.</li>
    </ul>
  </section>

  <section>
    <h2>5. Your Choices and Rights</h2>
    <p>Depending on applicable laws, you may have the right to:</p>
    <ul>
      <li>Access your personal information</li>
      <li>Request corrections</li>
      <li>Request deletion ("right to be forgotten")</li>
      <li>Unsubscribe from newsletters</li>
      <li>Object to certain data processing</li>
      <li>Withdraw consent at any time</li>
    </ul>
    <p>To exercise any of these rights, please contact me at the email listed below.</p>
  </section>

  <section>
    <h2>6. Cookies and Tracking Technologies</h2>
    <p>My website may use cookies and similar technologies:</p>
    <ul>
      <li><strong>Necessary Cookies:</strong> Enable core site functionality.</li>
      <li><strong>Analytics Cookies:</strong> Understand usage and performance (e.g., Google Analytics).</li>
    </ul>
    <p>You can manage cookie preferences through your browser settings. Disabling cookies may affect site functionality.</p>
  </section>

  <section>
    <h2>7. Links to Other Websites</h2>
    <p>This site may contain links to third-party websites. I am not responsible for their privacy practices or content. Always review their policies.</p>
  </section>

  <section>
    <h2>8. Security of Your Information</h2>
    <p>I use reasonable measures to protect your data but cannot guarantee absolute security. Transmission over the internet involves risk.</p>
  </section>

  <section>
    <h2>9. Children's Privacy</h2>
    <p>This site is not intended for children under 13. I do not knowingly collect data from them. If you believe a child has provided data, contact me for removal.</p>
  </section>

  <section>
    <h2>10. Changes to This Privacy Policy</h2>
    <p>I may update this Privacy Policy. Changes will be posted on this page with a revised "Last Updated" date. Review it periodically for updates.</p>
  </section>

  <section>
    <h2>11. Contact Me</h2>
    <p>If you have questions or concerns about this policy, reach out at:</p>
    <address>
      Guillermo Medel<br />
      <a href="mailto:GuillermoMedel@GuillermoMedel.com">GuillermoMedel@GuillermoMedel.com</a>
    </address>
  </section>`,oe={class:`space-y-2`},se={class:`space-y-2`},ce={class:`flex items-center`},le=[`id`,`aria-labelledby`],ue={class:`ml-2 text-sm`},de=[`id`,`for`],fe=[`id`],pe={class:`border-t border-white/10 pt-4`},me={class:`flex flex-col items-center space-y-2 text-center`},he={class:`flex space-x-2`},ge={class:`p-2 rounded-lg bg-primary-600/10`},_e={class:`p-2 rounded-lg bg-primary-600/10`},ve=Object.assign(te(m({__name:`NewsletterHero`,props:{emailLabel:{},nameLabel:{},privacyLabel:{},privacyButton:{},buttonLabel:{}},setup(e){let t=a(),u=b({email:``,name:``,consent:!1}),d=b(!1),f=b(null),{createItem:p}=E(),m=async()=>{if(!u.value.consent)f.value={type:`error`,text:`Please agree to the privacy policy`};else{d.value=!0,f.value=null;try{await p(`newsletterSubs`,{email:u.value.email,name:u.value.name,consent_given:!0,subscribed_at:new Date().toISOString()}),f.value={type:`success`,text:`Thank you for subscribing!`},u.value={email:``,name:``,consent:!1}}catch(e){console.error(`Subscription process failed:`,e),f.value={type:`error`,text:`Subscription failed. You may already be subscribed or the server is unavailable.`}}finally{d.value=!1}}};return(a,p)=>(h(),l(`div`,null,[n(i(k),null,{default:_(()=>[n(i(j),{class:`p-6 space-y-6`},{default:_(()=>[c(`form`,{onSubmit:T(m,[`prevent`]),class:`space-y-4`},[c(`div`,oe,[n(i(V),{for:`${i(t)}-email`},{default:_(()=>[r(v(e.emailLabel),1)]),_:1},8,[`for`]),n(i(H),{id:`${i(t)}-email`,modelValue:i(u).email,"onUpdate:modelValue":p[0]||=e=>i(u).email=e,type:`email`,placeholder:``,required:``,class:`bg-white/10 border-white/20 focus:ring-2 focus:ring-primary-500`},null,8,[`id`,`modelValue`])]),c(`div`,se,[n(i(V),{for:`${i(t)}-name`},{default:_(()=>[r(v(e.nameLabel),1)]),_:1},8,[`for`]),n(i(H),{id:`${i(t)}-name`,modelValue:i(u).name,"onUpdate:modelValue":p[1]||=e=>i(u).name=e,type:`text`,placeholder:``,class:`bg-white/10 border-white/20 focus:ring-2 focus:ring-primary-500`},null,8,[`id`,`modelValue`])]),c(`div`,ce,[o(c(`input`,{id:`${i(t)}-consent`,"aria-labelledby":`${i(t)}-consent-label ${i(t)}-privacy`,"onUpdate:modelValue":p[2]||=e=>i(u).consent=e,type:`checkbox`,required:``,class:`w-4 h-4 rounded text-primary-600 bg-white/10 border-white/20 focus:ring-primary-500`},null,8,le),[[w,i(u).consent]]),c(`div`,ue,[c(`label`,{id:`${i(t)}-consent-label`,for:`${i(t)}-consent`},v(e.privacyLabel),9,de),n(ie,{title:`Privacy Policy`,description:`This Privacy Policy explains how information may be collected, used, and shared.`,htmlContent:i(ae)},{button:_(()=>[c(`button`,{id:`${i(t)}-privacy`,type:`button`,class:`cursor-pointer text-primary hover:underline`},v(e.privacyButton),9,fe)]),_:1},8,[`htmlContent`])])]),n(i(A),{size:`lg`,class:`w-full`,disabled:i(d),"aria-busy":i(d),type:`submit`},{default:_(()=>[r(v(e.buttonLabel),1)]),_:1},8,[`disabled`,`aria-busy`])],32),i(f)?(h(),l(`div`,{key:0,role:`status`,class:s([`p-4 text-sm rounded-lg`,{"bg-green-900/50 text-green-300":i(f).type===`success`,"bg-red-900/50 text-red-300":i(f).type===`error`}])},v(i(f).text),3)):S(``,!0),c(`div`,pe,[c(`div`,me,[c(`div`,he,[c(`div`,ge,[n(i(K),{class:`w-5 h-5 text-primary-400`})]),c(`div`,_e,[n(i(G),{class:`w-5 h-5 text-primary-400`})])])])])]),_:1})]),_:1})]))}}),[[`__scopeId`,`data-v-7152a317`]]),{__name:`SectionsNewsletterHero`}),ye={class:`flex flex-col w-full md:flex-row lg:flex-col`},be={class:`grid content-center w-full px-2 mb-8 md:w-1/2 lg:w-full md:pr-16 lg:pr-0 md:mb-4 md:px-0`},xe={class:`mb-2 text-2xl font-bold tracking-tight text-primary md:text-3xl lg:text-4xl`},Se={class:`mt-3 text-sm line-clamp-3`},Z=Object.assign(m({__name:`Subscribe`,props:{title:{type:String,default:`Join Newsletter`},description:{type:String,default:`Stay updated with the latest news, articles, and resources. Subscribe and never miss out!`},email:{type:String,default:`Email Address`},name:{type:String,default:`Name (Optional)`},privacy:{type:String,default:`I agree to receive emails and accept the`},privacyButton:{type:String,default:`privacy policy`},button:{type:String,default:`Subscribe Now`}},setup(e){return(t,r)=>{let i=ve;return h(),l(`div`,ye,[c(`div`,be,[c(`h2`,xe,v(e.title),1),c(`p`,Se,v(e.description),1)]),n(i,{"email-label":e.email,"name-label":e.name,"privacy-label":e.privacy,"privacy-button":e.privacyButton,"button-label":e.button,class:`w-full md:w-1/2 md:pl-2 lg:pl-0 lg:w-full`},null,8,[`email-label`,`name-label`,`privacy-label`,`privacy-button`,`button-label`])])}}}),{__name:`SectionsSubscribe`}),Ce=[`src`,`alt`,`loading`,`fetchpriority`,`decoding`],we={class:`flex items-center gap-3 mb-3`},Te={key:0,class:`rounded-full bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary`},Ee={class:`flex items-center gap-1.5 text-xs font-medium text-muted-foreground`},De=[`innerHTML`],Oe={class:`flex items-center gap-2 mt-4 text-sm font-semibold transition-all text-primary group-hover:gap-3`},Q=Object.assign(m({__name:`BlogHorizontal`,props:{title:{},description:{},created:{},slug:{},collectionId:{},id:{},coverImage:{},index:{},baseUrl:{},featured:{type:Boolean},isSp:{type:Boolean}},setup(t){let a=t,o=e(),u=p(()=>new Date(a.created).toLocaleDateString(a.isSp?`es-MX`:`en-US`,{year:`numeric`,month:`short`,day:`numeric`})),d=p(()=>o.public.trailingSlash===!0?`${(a.baseUrl||``).replace(/\/+$/,``)}${re(a.slug)}`:`${a.baseUrl||``}/blog${a.slug}`),f=p(()=>`${o.public.pocketbaseUrl}api/files/${a.collectionId}/${a.id}/${a.coverImage}`),m=p(()=>a?.description?.trim()||``);return(e,a)=>{let o=D;return h(),y(i(k),{class:s([`w-full overflow-hidden transition-all duration-300 border shadow-md group hover:shadow-xl hover:-translate-y-1 border-border/40 bg-card/50 backdrop-blur-sm`,{"border-primary/25 bg-card":t.featured}])},{default:_(()=>[n(i(j),{class:`p-0`},{default:_(()=>[n(o,{to:i(d),class:`flex flex-col w-full h-full md:flex-row`},{default:_(()=>[t.coverImage?(h(),l(`div`,{key:0,class:s([`relative aspect-[16/9] w-full shrink-0 overflow-hidden bg-muted`,t.featured?`md:aspect-[16/10] md:w-[55%]`:`md:min-h-48 md:w-2/5 md:aspect-auto`])},[i(f)?(h(),l(`img`,{key:0,src:i(f),alt:t.title,width:`600`,height:`338`,loading:t.featured?`eager`:`lazy`,fetchpriority:t.featured?`high`:void 0,class:`absolute inset-0 block h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105`,decoding:t.featured?void 0:`async`},null,8,Ce)):S(``,!0),a[0]||=c(`div`,{class:`absolute inset-0 transition-opacity duration-500 opacity-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent group-hover:opacity-100`},null,-1)],2)):S(``,!0),c(`div`,{class:s([`flex min-w-0 flex-col w-full p-6 md:p-8`,t.featured?`justify-center lg:p-10`:`justify-between`])},[c(`div`,null,[c(`div`,we,[t.featured?(h(),l(`span`,Te,v(t.isSp?`Artículo más reciente`:`Latest article`),1)):S(``,!0),c(`span`,Ee,[n(i(ne),{class:`w-3.5 h-3.5`}),r(` `+v(i(u)),1)])]),(h(),y(ee(t.featured?`h2`:`h3`),{class:s([`mb-3 font-bold leading-tight transition-colors group-hover:text-primary`,t.featured?`text-2xl sm:text-3xl`:`line-clamp-2 text-xl`])},{default:_(()=>[r(v(t.title),1)]),_:1},8,[`class`])),c(`p`,{class:`text-sm leading-relaxed text-muted-foreground line-clamp-3`,innerHTML:i(m)},null,8,De)]),c(`div`,Oe,[c(`span`,null,v(t.isSp?`Leer más`:`Read More`),1),n(i(W),{class:`w-4 h-4 transition-transform duration-300 group-hover:translate-x-1`})])],2)]),_:1},8,[`to`])]),_:1})]),_:1},8,[`class`])}}}),{__name:`CardsBlogHorizontal`}),ke={class:`flex flex-col w-full min-h-screen gap-8 pb-16 lg:min-h-0 lg:pb-24 lg:flex-row`,id:`main-content`},Ae={id:`main-content-heading`,class:`sr-only`},$={id:`right-rail`,"aria-labelledby":`sidebar-heading`,class:`w-full lg:w-1/3`},je={class:`lg:z-10 lg:sticky top-24`},Me={id:`sidebar-heading`,class:`sr-only`},Ne=Object.assign(m({__name:`FixedRail`,props:{isSp:{type:Boolean}},setup(e){let t={hidden:{opacity:0,y:40},visible:{opacity:1,y:0,transition:{duration:.8,ease:[.16,1,.3,1]}}};return(r,a)=>(h(),l(`div`,ke,[n(i(U).section,{variants:t,"aria-labelledby":`main-content-heading`,class:`w-full gap-4 lg:w-2/3`},{default:_(()=>[c(`h2`,Ae,v(e.isSp?`Más artículos`:`Main content`),1),x(r.$slots,`main`)]),_:3}),c(`aside`,$,[c(`div`,je,[c(`h2`,Me,v(e.isSp?`Contenido adicional`:`Additional content`),1),x(r.$slots,`right`)])])]))}}),{__name:`ContainersFixedRail`}),Pe={class:`grid w-full gap-4`},Fe={class:`hidden md:grid`},Ie=Object.assign(m({__name:`Blog`,props:{content:{type:Array,required:!0},baseUrl:{type:String},isSp:Boolean,newsLetterModule:{type:Object,default:()=>({})}},setup(e){return(r,i)=>{let a=Q,o=Z,s=Ne;return h(),y(s,{"is-sp":e.isSp},{main:_(()=>[c(`div`,Pe,[(h(!0),l(g,null,u(e.content,(t,i)=>(h(),l(g,{key:t.id},[n(a,{title:t.title,description:t.description,created:t.created,slug:t.slug,"collection-id":t.collectionId,id:t.id,"cover-image":t.cover_image,index:i,"base-url":e.baseUrl,"is-sp":e.isSp},null,8,[`title`,`description`,`created`,`slug`,`collection-id`,`id`,`cover-image`,`index`,`base-url`,`is-sp`]),i===2?x(r.$slots,`after-third-post`,{},void 0,void 0,0):S(``,!0)],64))),128))])]),right:_(()=>[x(r.$slots,`sidebar`,{},()=>[c(`div`,Fe,[n(o,t(C(e.newsLetterModule)),null,16)])])]),_:3},8,[`is-sp`])}}}),{__name:`SectionsBlog`});export{Q as n,Z as r,Ie as t};