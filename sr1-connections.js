// Official destinations checked December 3, 2026. Educational links never gate play.
export const sources = {
 mission:{title:'About Us · SR1',url:'https://www.sr1tech.org/about'},
 robotics:{title:'SR1 Robotics',url:'https://www.sr1robotics.com/'},
 programs:{title:'Programs · SR1',url:'https://www.sr1tech.org/programs'},
 team:{title:'SR1 Team',url:'https://www.sr1tech.org/about-1'},
 contact:{title:'Contact · SR1',url:'https://www.sr1tech.org/contact'},
 school:{title:'SR1 College Preparatory and STEM Academy',url:'https://www.sr1cpsa.org/'},
 learning:{title:'Learning · SR1 CPSA',url:'https://www.sr1cpsa.org/learning'},
 agriculture:{title:'SR1 Agriculture and Food Science',url:'https://www.sr1ag.org/'},
 research:{title:'Research · SR1 Agriculture and Food Science',url:'https://www.sr1ag.org/general-6'},
 conservation:{title:'C.O.O.L. Conservation',url:'https://www.sr1ag.org/conservation'},
 college:{title:"SR1 Students Experience Dual Pre-College Adventures at Mississippi's Top Universities",url:'https://www.sr1tech.org/post/sr1-students-experience-dual-pre-college-adventures-at-mississippi-s-top-universities'},
 coding:{title:'C.O.O.L. Zone Scholars Showcase Creativity and Coding Skills Through Scratch Animation Projects',url:'https://www.sr1tech.org/post/c-o-o-l-zone-scholars-showcase-creativity-and-coding-skills-through-scratch-animation-projects'},
 innovation:{title:'SR1 Rural Education & Innovation Center',url:'https://www.sr1tech.org/initiatives/sr1-rural-education-and-innovation-center'}
};
export const externalLink=(label,url)=>`<a class="sr1-external" href="${url}" target="_blank" rel="noopener noreferrer">${label}<span class="external-note"> · official website ↗</span></a>`;
const links=(...pairs)=>pairs.map(([label,key])=>({label,url:sources[key].url}));
export const destinations=[
 {name:'SR1 — Scientific Research',art:'buildings/community',description:'Making education, health, and technology available to all.',url:'https://www.sr1tech.org/',label:'Explore SR1'},
 {name:'SR1 College Preparatory and STEM Academy',art:'buildings/school',description:'Discover our STEM-focused and college preparatory learning community.',url:sources.school.url,label:'Discover Our School'},
 {name:'SR1 Agriculture and Food Science',art:'buildings/greenhouse',description:'Explore agriculture, food science, research, education, and innovation.',url:sources.agriculture.url,label:'Explore Agriculture & Food Science'}
];
export function websiteCards(){return `<div class="sr1-website-cards">${destinations.map(d=>`<article><img src="assets/${d.art}.png" alt=""/><div><h3>${d.name}</h3><p>${d.description}</p>${externalLink(d.label,d.url)}</div></article>`).join('')}</div>`}
export const villageInformation={
 university:{title:'College & Career Discovery',text:'Imagine what comes next. Our published pre-college adventures show scholars exploring university life and new subjects.',key:'college',label:'Explore Our Pre-College Adventures'},
 lab:{title:'Learning Through STEM',text:'Ask, create, test, and try again. At SR1 CPSA, STEM connects classroom subjects with hands-on discovery.',key:'learning',label:'Explore Our Learning Approach'},
 greenhouse:{title:'Agriculture & Food Science',text:'Growing food connects science with daily life. Our Agriculture and Food Science Department brings together education, research, and training.',key:'agriculture',label:'Discover SR1 Agriculture'},
 community:{title:'Our SR1 Community',text:'We bring learners and communities together through education, health, and technology. Discover our C.O.O.L. programs and the people behind them.',key:'programs',label:'Explore Our Programs'},
 school:{title:'SR1 College Preparatory and STEM Academy',text:'Discover our STEM and college preparatory learning community, where curiosity, literacy, and creative problem-solving grow together.',key:'school',label:'Discover Our School'}
};
const entries=[
 ['Community grows when we share opportunities. Our mission is making education, health, and technology available to all.',links(['Discover Our Mission','mission'])],
 ['STEM brings questions and ideas together. Explore our school’s approach to hands-on learning.',links(['Explore Our STEM Education','learning'])],
 ['Food connects farms and communities. Discover how our agriculture work brings education and food science together.',links(['Discover SR1 Agriculture','agriculture'])],
 ['A campus visit can spark new questions. Read about our scholars’ published pre-college adventures.',links(['Explore Our Pre-College Adventures','college'])],
 ['Building and testing are ways to learn. Discover our school’s approach to investigating ideas.',links(['Discover Hands-On Learning','learning'])],
 ['Thoughtful creations help us celebrate one another. Meet the people behind our learning community.',links(['Meet the SR1 Team','team'])],
 ['Our C.O.O.L. programs connect learning with opportunities beyond the classroom.',links(['Explore Our Programs','programs'])],
 ['Building and programming robots helps us practice teamwork, problem-solving, and STEM skills. Explore SR1 Robotics.',links(['Explore SR1 Robotics','robotics'])],
 ['Curiosity helps us imagine future studies. Read about our scholars’ college exploration experiences.',links(['Discover College Opportunities','college'])],
 ['A growing plant invites careful observation. Explore our agriculture education and research.',links(['Discover Agriculture & Food Science','agriculture'],['See Science in Action','research'])],
 ['Creative construction starts with an idea and improves through testing. Explore STEM-infused learning at our school.',links(['Explore Our Learning Approach','learning'])],
 ['Food choices connect science and daily life. Explore our work toward food equity through research and education.',links(['Discover Health & Food Science','agriculture'])],
 ['Remembering places can inspire future questions. Discover our published college adventures.',links(['Explore College Preparation','college'])],
 ['Today’s questions can inspire tomorrow’s possibilities. Read about our planned Rural Education & Innovation Center.',links(['Discover Education & Career Opportunities','innovation'])],
 ['Patterns, observation, and mathematics help us investigate the world. Keep asking questions with SR1 CPSA.',links(['Explore STEM at SR1 CPSA','learning'])],
 ['Nature invites us to investigate habitats and waterways. Discover our GO! Wild in Nature learning experiences.',links(['Discover Outdoor Learning','programs'])],
 ['Science, technology, engineering, mathematics, and literacy grow together in our school community.',links(['Discover Our School','school'],['Explore Our Learning Approach','learning'])],
 ['Kindness begins with noticing others. Find ways to connect with our SR1 community.',links(['Get Involved with SR1','contact'])],
 ['Learning opens many paths. Explore stories of college discovery and our vision for future learning spaces.',links(['Explore Future Opportunities','college'],['Discover Our Innovation Vision','innovation'])],
 ['Thoughtful use of resources supports a healthier world. Explore our agriculture conservation work.',links(['Discover Conservation & Sustainability','conservation'])],
 ['Learning about habitats helps us care for nature. Our GO! Wild in Nature work connects learners with wildlife and ecosystems.',links(['Discover GO! Wild in Nature','programs'])],
 ['Reading and writing help us share ideas. Our C.O.O.L. Literacy work encourages comprehension and shared reading.',links(['Explore C.O.O.L. Literacy','programs'])],
 ['A little gratitude strengthens community. Keep the conversation growing with SR1.',links(['Connect with Our Community','contact'])],
 ['Our holiday adventure may be ending, but there is always more to discover with SR1.',destinations.map(d=>({label:d.name,url:d.url}))]
];
export const connections=Object.fromEntries(entries.map(([text,links],i)=>[i+1,{text,links}]));
export function connectionPanel(day){const c=connections[day];return `<section class="sr1-connection" aria-label="The SR1 Connection"><h2>${day===24?'Keep Discovering with SR1':'The SR1 Connection'}</h2><p>${c.text}</p><nav aria-label="Official SR1 resources">${c.links.map(l=>externalLink(l.label,l.url)).join('')}</nav></section>`}
