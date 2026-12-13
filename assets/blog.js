(function(){
// Comments are stored in Dr. Deshpande's Google Sheet via an Apps Script web app and shown only after he approves them.
var ENDPOINT='https://script.google.com/macros/s/AKfycbzuFPyqHsQHMq8GARhRvJKDwxVcAMS8oqUfENZD8v1jaPydqVxu72WU_FT8aJA8zgFw/exec';
var sec=document.getElementById('comments');if(!sec)return;
var post=sec.getAttribute('data-post'),list=document.getElementById('cm-list'),form=document.getElementById('cm-form'),msg=document.getElementById('cm-msg');
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function fd(s){var d=new Date(s);return isNaN(d)?'':d.toLocaleDateString('en-IN',{day:'numeric',month:'long',year:'numeric'})}
function who(n,d){var p=el('p','cm-who',n);if(d){var t=el('time','',fd(d));t.setAttribute('datetime',d);p.appendChild(t)}return p}
function render(cs){list.innerHTML='';if(!cs.length){list.appendChild(el('li','cm-empty','No comments yet. Be the first to ask a question.'));return}
 cs.forEach(function(c){var li=el('li');li.appendChild(who(c.name,c.date));li.appendChild(el('p','cm-text',c.text));
  if(c.reply){var r=el('div','cm-reply');r.appendChild(who('Dr. Shantanu Deshpande',c.replyDate||''));r.appendChild(el('p','cm-text',c.reply));li.appendChild(r)}
  list.appendChild(li)})}
if(!ENDPOINT){render([])}else{
 fetch(ENDPOINT+'?post='+encodeURIComponent(post)).then(function(r){return r.json()}).then(function(j){render((j&&j.comments)||[])}).catch(function(){list.innerHTML='';list.appendChild(el('li','cm-empty','Comments could not be loaded right now.'))})}
form.addEventListener('submit',function(e){e.preventDefault();msg.className='cm-msg';
 var f=form.elements,name=f.name.value.trim(),text=f.text.value.trim(),email=f.email.value.trim();
 if(!name||!text){msg.className='cm-msg err';msg.textContent='Please enter your name and a comment.';return}
 if(email&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){msg.className='cm-msg err';msg.textContent='Please check the email address, or leave it blank.';return}
 if(f.website.value){msg.textContent='Thank you. Your comment will appear after review.';form.reset();return}
 if(!ENDPOINT){msg.className='cm-msg err';msg.textContent='Comments are not switched on yet. Please try again later.';return}
 var b=form.querySelector('button');b.disabled=true;msg.textContent='Sending…';
 fetch(ENDPOINT,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({post:post,title:document.title,name:name,email:email,text:text})})
 .then(function(r){return r.json()}).then(function(j){if(!j||!j.ok)throw 0;msg.textContent='Thank you. Your comment will appear after review.';form.reset()})
 .catch(function(){msg.className='cm-msg err';msg.textContent='Your comment could not be sent. Please try again.'})
 .then(function(){b.disabled=false})});
})();
