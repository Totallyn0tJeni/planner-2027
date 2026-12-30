// ----- job: career and application resources from Hinna Zeejah's site (read December 29, 2026) -----
Object.assign(P,{job:'M3 8h18v12H3zM9 8V5h6v3M3 13h18M12 12v2'});
MAIN.splice(MAIN.findIndex(m=>m[0]=='join')+1,0,['job','Job','job']);
const JOBDOC=id=>`https://docs.google.com/document/d/${id}/edit`;
const JOBS=[
 {id:'resume',t:'Résumé template',d:'A clean one-page résumé layout you can copy and fill in.',u:JOBDOC('1ftvPiycK0JwepBpF0bwwkh1Wopa_XLHdp9oJ0FY3BDY'),k:[
  'One page in this order: Education, Technical Skills, Relevant Experience, then Projects.',
  'Split skills into three lines: languages, technologies and tools.',
  'Every bullet follows one formula: you achieved an outcome, through these methods or tools, shown by a number.',
  'Each project line names the tools you used and the month you finished it.'],
  f:'Rewrite your Zebra Robotics, Loop and Mechawolves bullets with the outcome, method and number formula, and list your best two or three projects with their tools.'},
 {id:'interview',t:'Interview preparation guide',d:'Sixteen common interview questions, what each one is really testing, and how to answer.',u:JOBDOC('1taPbdvIf0qe946MpmQrVraqeHsP1bA_tqTIGSadPDmg'),k:[
  'Do not memorize answers. Write out your three strongest stories once and bend them to fit many questions.',
  'For "walk me through a project", lead with the problem, then one thing that broke and what you changed.',
  'For a challenge or failure, pick a mistake you caused, not a teammate, and say what you do differently now.',
  'Bring three questions for them and ask two, with at least one specific to that team.',
  'Say "I", not "we", so they can tell what you did. Name a time limit for when you ask for help when stuck.',
  'Send a short thank-you email the same day that mentions one specific thing they told you.'],
  f:'Good stories to prepare: a robotics build that broke, running WolfHacks marketing, and one coding project you finished.'},
 {id:'about',t:'How to answer "Tell me about yourself"',d:'A fill-in-the-blank template for a confident answer in under two minutes.',u:JOBDOC('1EGXlbTLHZtbGuJdL_KdPgsSbsyNr44UKNuuvETdGKp8'),k:[
  'Use present, past, future: what you do now, how you got here, and why this role is your next step.',
  'Include at least one number in the present part.',
  'Change the future part for every company you interview with.',
  'Do not read your résumé line by line or share personal details unrelated to the job.',
  'Time yourself, record it once on your phone, and practise it three times before the interview.'],
  f:'Present: first-year Computer Science co-op student at McMaster. Past: robotics and hackathon organizing. Future: why this summer co-op team.'},
 {id:'recruiters',t:'How recruiters find you on LinkedIn',d:'A ten-point checklist for showing up in recruiter searches.',u:JOBDOC('196_CXRa54T34cEzjck96WAzkPoToAQOTOPJ7U6uCiiU'),k:[
  'Recruiters search with filters, so treat your profile like a database record, not a webpage.',
  'If you only have fifteen minutes: set your location to the city you want to work in, fill your Skills section, and copy the exact spelling of skills from job postings.',
  'Your headline should say the role you want plus your two strongest tools, not only your school.',
  'Follow target companies, click their job posts, comment on posts from their engineers, and connect with one person inside each company.',
  'Update your profile the same week a role you want is posted, because recent activity is a search signal.'],
  f:'Set your LinkedIn location to Toronto, since that is where you want your summer job, and add every tool from three co-op postings you like.'},
 {id:'card',t:'Creating your own LinkedIn business card',d:'How to make a digital LinkedIn card people can scan at events.',u:JOBDOC('1Sa12RZ4ckVWkusD8s6oFWpcxCOOHOA9ga-nZRY2uw5c'),k:[
  'In the LinkedIn app: your profile, the three dots, then Business card. It is rolling out slowly, so it may not show yet.',
  'Keep it simple: your name as on your résumé, a short headline, your school and year, and the role you are looking for.',
  'Only share contact details you are comfortable giving strangers at a public event.',
  'Add it to your phone wallet and test it with a friend before an event.',
  'Backup that works today: the scan code button in the LinkedIn search bar, saved to your photos.',
  'Follow up with people you met within twenty-four hours.'],
  f:'Set this up before DeltaHacks and the next career fair, with "Seeking Summer 2027 co-op" on it.'},
 {id:'network',t:'Networking script template',d:'Six message templates for reaching out to people, from cold to warm.',u:JOBDOC('1i4eWkeIP5gX79ffne54OGlug0X27mURdsYgaTXnlu9Q'),k:[
  'A cold connection note must stay under three hundred characters, the LinkedIn limit.',
  'After they accept, ask for a fifteen-minute chat and mention something specific from their profile.',
  'Only ask for a referral once you have some rapport, and include the job link and your résumé in the same message.',
  'When asking for a chat, offer two or three specific time windows.',
  'Send a thank-you within twenty-four hours, and always give a reason when you reconnect with someone after months.'],
  f:'Use the coffee chat template with McMaster alumni at Microsoft, Google, Meta and the Royal Bank of Canada.'},
 {id:'portfolio',t:'How to build your portfolio',d:'Hinna\'s step-by-step way to build a portfolio website in about twenty minutes.',u:JOBDOC('1yKcbCwdCE3zMcY5UFWqogJZ7pqErYnDXw0hFfKVZsDA'),k:[
  'Find a design you like on Pinterest, have a chatbot turn the screenshot into a detailed prompt, then let Claude Code build it.',
  'Four sections: your name and one line about you, three projects at most, a short about section, and contact links with your résumé.',
  'Every project needs what it does, what you built it with, and one real number.',
  'Put it online for free, then add the link to your résumé, LinkedIn and GitHub right away.',
  'A live site with three okay projects beats a perfect one that never gets published.'],
  f:'You already have a portfolio on Vercel. Check that each project card has one real number and that the link is on your résumé, LinkedIn and GitHub.'},
 {id:'path',t:'My path to internships and roles',d:'How Hinna went from no connections to internships and fellowships every year of university.',u:JOBDOC('15Sd4Qdhin9TvAET0M54A3Y9Dokjf1hOVHVtsGGk8rLA'),k:[
  'Free programs opened doors for her: Break Through Tech, Google Summer of Code and a National Aeronautics and Space Administration academy.',
  'Take a leadership role in a tech club, not just a membership, so you have real projects to talk about.',
  'An on-campus job in your field, a certification, hackathons and career fairs all count as experience.',
  'Build real relationships with professors through office hours and follow-up emails.',
  'Find your people, especially other women in tech, and share what you learn while you learn it.',
  'Pick one of these and do it this month, not all of them.'],
  f:'You already lead in clubs and organize hackathons. Adding a McMaster tech club role or an on-campus technology job would round it out.'},
 {id:'bigtech',t:'Hacks for big tech interviews',d:'Templates and habits for getting interviews at large tech companies.',u:JOBDOC('1tlBRTvKG_YgdDzPBIULF8n483bv-JoYk1x5kmlf3lMo'),k:[
  'The same day you apply, message a university recruiter: who you are, the role and job number, and one thing you built.',
  'Follow up once after five to seven days, then move on.',
  'Ask alumni for their story first, and only ask for a referral after the chat. Reach out to three to five per company.',
  'Turn on LinkedIn job alerts for your target companies and apply within the first three days of a posting.',
  'Mirror the exact wording of the job posting on your résumé, but only for skills you really have.',
  'Put a project with a real number near the top, and look at early programs like Explore Microsoft, which aims at first-year students.'],
  f:'Explore Microsoft fits you as a first-year student. Set LinkedIn alerts for Microsoft, Google, Meta and the Royal Bank of Canada now.'},
 {id:'themed',t:'Fortnite-themed portfolio instructions',d:'Step-by-step instructions for building a game-inspired portfolio.',u:JOBDOC('1cZCyelZmdxqG3dstp42sR01ATgyhZcvAwUKUiHhyED0'),k:[
  'Collect three to five reference images of a game style you love, and gather your real information in one document first.',
  'Have a chatbot write a detailed build prompt, then let Claude Code build the site in its own folder.',
  'Use the game only as style inspiration. Never use its logo, characters or official art.',
  'Fill in your real content one section at a time, and keep your résumé on the first screen.',
  'Keep animations to two or three moments, no sound that plays by itself, and make sure it works on a phone.'],
  f:'A fun option if you want a second, themed version of your portfolio. A robotics or arcade theme could suit you.'},
 {id:'freshman',t:'How to get experience as a first-year student',d:'Six ways to build real experience before your first internship.',u:JOBDOC('1NfiJZeMTiwMsDkOA798V9LIRSl4mA1jPdON0_Hn6U68'),k:[
  'Forage: free job simulations from real companies, about one to six hours each, open anytime.',
  'Parker Dewey paid micro internships and the National Aeronautics and Space Administration academy are for students at American schools.',
  'Break Through Tech runs a year-long artificial intelligence program. Check its eligibility rules for your school.',
  'Google Summer of Code pays a stipend for open source work. Applications usually open in the spring.',
  'Email a startup founder directly from the Y Combinator company list. Five thoughtful emails beat fifty copied ones.',
  'Label these honestly on your résumé: a job simulation is not an internship.'],
  f:'Forage and founder emails work for you right away. The two American-only programs likely do not apply to McMaster students.'},
 {id:'opensource',t:'Your guide to open source coding',d:'How to find an open source project, make your first contribution, and apply to Google Summer of Code.',u:JOBDOC('1rBAs-5RAZmjcKRRz92djn12WFauLpVzn'),k:[
  'Open source code is public. You copy it, make a change on a branch, and send it back for a maintainer to review.',
  'Google Summer of Code is a paid, remote program for people 18 or older who are students or new to open source.',
  'Applications usually open in mid March for about two weeks. Check the official site for 2027 dates.',
  'January: pick two or three organizations, join their chat, set up their project and make one small contribution.',
  'Look for active projects with issues labelled "good first issue", and read the contributing guide before changing anything.',
  'A strong proposal covers you, the problem, your plan, a week-by-week timeline and what you already contributed.'],
  f:'This is a good January project for you: pick two organizations this week so you are ready before applications open.'},
 {id:'aiml',t:'Breaking into artificial intelligence and machine learning',d:'A step-by-step roadmap with free resources and a sixteen-week plan.',u:JOBDOC('1Xr1fkZOeTv0S0bkjfcRUGoLDKb-dTQu6yuZTLlFEqGI'),k:[
  'Four steps: learn Python, learn the math alongside, learn the basics of machine learning, then build projects.',
  'Learn Python up to the point where you can load, clean and chart a dataset.',
  'Learn linear algebra, calculus and statistics for intuition, at the moment you need them.',
  'Start with simple models in scikit-learn before neural networks in PyTorch.',
  'One finished, documented project on GitHub beats ten tutorials. The plan assumes eight to ten hours a week for sixteen weeks.'],
  f:'Your McMaster calculus and linear algebra courses already cover part of Step 2.'}
];
const jobRead=id=>!!S.job?.read?.[id];
function vJob(){const n=JOBS.filter(j=>jobRead(j.id)).length;return head('Job <i>guides</i>','Career and application guides from Hinna Zeejah, with what each one means for your summer 2027 co-op search.',`<span class="mute">${n} of ${JOBS.length} read</span>`)
 +`<div class="card jobtop"><h2>Start <i>here</i></h2><ol><li>Fix your LinkedIn location, headline and skills (How recruiters find you on LinkedIn).</li><li>Write your "Tell me about yourself" answer and three stories (Interview preparation guide).</li><li>Pick two open source organizations this January (Your guide to open source coding).</li></ol></div>`
 +`<ul class="jobs">${JOBS.map(j=>`<li><details class="jg job ${jobRead(j.id)?'done':''}" ${U.jobOpen===j.id?'open':''}><summary><span><h3>${esc(j.t)}</h3><small>${esc(j.d)}</small></span></summary><div class="stack jobin"><ul class="jk">${j.k.map(k=>`<li>${esc(k)}</li>`).join('')}</ul><p class="jfor"><b>For you:</b> ${esc(j.f)}</p><div class="row"><a class="btn" href="${esc(j.u)}" target="_blank" rel="noopener">${ic('link')}Open the guide</a></div></div></details>${tick('jobTick',j.id,jobRead(j.id),`Mark ${j.t} as read`)}</li>`).join('')}</ul><p class="mute small" style="margin-top:22px">Read on December 29, 2026. These are summaries in my own words. Program dates change every year, so check the official site before you apply.</p>`+phoneSaved}
Object.assign(VIEWS,{job:vJob});
Object.assign(ExOn,{jobTick(id){const was=jobRead(id),t=JOBS.find(j=>j.id==id)?.t||'Guide';U.jobOpen=null;act(was?`${t} marked as not read`:`${t} marked as read`,()=>{S.job||={read:{}};S.job.read||={};if(was)delete S.job.read[id];else S.job.read[id]=true})}});
document.addEventListener('toggle',e=>{const d=e.target;if(d.matches?.('details.job')){const id=JOBS[[...$$('details.job')].indexOf(d)]?.id;if(d.open)U.jobOpen=id;else if(U.jobOpen==id)U.jobOpen=null}},true);
