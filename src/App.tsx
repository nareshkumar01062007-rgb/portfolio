import { useRef, useState, type CSSProperties } from 'react'

const assetPathPrefix = '/assets'
const asset = (name: string) => `${assetPathPrefix}/${name}`
const url = (name: string) => `url("${asset(name)}")`
const unit = (n: number) => `calc(${n} * var(--u))`
const box = (x: number, y: number, w: number, h: number): CSSProperties => ({
  left: unit(x), top: unit(y), width: unit(w), height: unit(h),
})

function Picture({ name, alt, className = '', style }: {
  name: string; alt: string; className?: string; style?: CSSProperties
}) {
  const [failed, setFailed] = useState(false)
  if (failed) return alt ? <span style={style} className={`${className} grid place-items-center bg-[#25143a] p-2 text-center text-sm text-white`}>{alt} unavailable</span> : null
  return <img src={asset(name)} alt={alt} className={className} style={style} onError={() => setFailed(true)} />
}

type Art = [name: string, x: number, y: number, w: number, h: number, transform?: string]

function Layer({ item, className = '', alt = '' }: { item: Art; className?: string; alt?: string }) {
  const [name, x, y, w, h, transform] = item
  return <Picture name={name} alt={alt} className={`pointer-events-none absolute block max-w-none ${className}`} style={{ ...box(x, y, w, h), transform }} />
}

const experiences = [
  { art: ['874188d7f13d2425.png', 50, 36, 115, 115], orbit: ['6dd6105e947e29de.svg', 53, 102, 111.339, 42.076], stars: [[53.57,112.74],[167.15,90.34],[69.45,55],[142.99,135.78]], gradient: '137.87deg,#130428 19.946%,#251043 67.641%,#38126d 107.08%' },
  { art: ['ffbfaa51a33113fa.png', 70, 48.96, 92, 92], orbit: ['6dd6105e947e29de.svg',60,102,111.339,42.076], stars: [[60.57,112.7],[174.15,90.3],[76.45,54.96],[149.99,135.74]], gradient: '106.075deg,#130428 .585%,#251043 16.317%,#38126d 29.327%,#261045 45.664%,#190634 54.438%' },
  { art: ['6747f919df8af824.png', 61, 37, 110, 110], orbit: ['efb9aeff2481f931.svg',57,109,111.339,42.076], stars: [[57.57,119.74],[171.15,97.34],[73.45,61.96],[146.99,142.74]], gradient: '106.075deg,#130428 .585%,#251043 16.317%,#38126d 29.327%,#261045 45.664%,#190634 54.438%' },
  { art: ['14a490d33930d7c0.png', 68, 46, 88, 88], orbit: ['a285e5be6ead8456.svg',62,98,111.339,42.076], stars: [[62.57,108.74],[168,86],[134,73],[151.99,131.78]], gradient: '168.905deg,#130428 37.22%,#251043 70.43%,#38126d 97.891%' },
] satisfies { art: Art; orbit: Art; stars: number[][]; gradient: string }[]

const experienceDescription = 'Virtual, task-based internship. Completed assigned frontend and web development projects.'
const experienceItems = [
  { title: 'Web Development Intern', organization: 'Prodigy InfoTech', period: 'May 1–31, 2026', description: experienceDescription, certificate: '/prodigy-certificate.jpeg' },
  { title: 'Web Development Intern', organization: 'InAmigos Foundation', period: 'July 6–19, 2026', description: 'Virtual internship. Developed an NGO awareness website and a personal portfolio. Manually tested the foundation website, documented broken gallery pagination, missing Causes page content and a contact form returning a 503 error. Prepared a website improvement report with functional findings and UI/UX recommendations, and designed a homepage UI in Figma.', certificate: '/inamigos-certificate.jpeg' },
  { title: 'AI Intern', organization: 'Internmo', period: 'November 2026 – present', description: 'Virtual AI internship in progress.', certificate: '' },
  { title: 'Campus Ambassador', organization: 'Hintro', period: 'November 2026 – present', description: 'Campus Ambassador role in progress.', certificate: '' },
]

function ExperienceCard({ entry, index, onOpen }: { entry: (typeof experiences)[number]; index: number; onOpen: () => void }) {
  const bottom = index > 1
  return (
    <article className="relative isolate min-h-[calc(193*var(--u))] rounded-[calc(15*var(--u))] shadow-[4px_7px_26px_#0000001f] max-[899px]:min-h-[152px]" style={{ backgroundImage: `linear-gradient(${entry.gradient})` }}>
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[calc(4*var(--u))] bg-[#4f228d] [mask-repeat:no-repeat]" style={{ maskImage: url(bottom ? '4217361a823db6eb.svg' : '44da50d10db651ef.svg'), maskSize: `${unit(622)} ${unit(220.061)}`, maskPosition: `${unit(-22)} ${unit(-19)}` }} />
      <div aria-hidden className="absolute left-0 top-0 max-[899px]:top-1/2 max-[899px]:-translate-y-1/2 max-[899px]:h-[calc(193*var(--u))]">
        <Layer item={entry.art} />
        <Layer item={[...entry.orbit, 'rotate(176.86deg) skewX(.62deg)']} />
        {entry.stars.map(([x, y], i) => <Layer key={x} item={[i < 2 ? '4cdda734d8bc290f.svg' : 'ab8f484c38fb7cb1.svg', x, y, 4.834, 4.418]} />)}
      </div>
      <div className="relative py-[calc(42*var(--u))] pl-[calc(198*var(--u))] pr-3 max-[899px]:py-4 max-[899px]:pl-[calc(184*var(--u))]">
        <h3 className="font-project-heading text-[calc(26*var(--u))] leading-[1.25] font-semibold max-[899px]:text-lg">{experienceItems[index].title}</h3>
        <p className="mt-[calc(3*var(--u))] max-w-[calc(232*var(--u))] font-project text-[calc(8*var(--u))] leading-[1.3125] font-medium max-[899px]:mt-1 max-[899px]:max-w-none max-[899px]:text-sm">{experienceItems[index].organization} · {experienceItems[index].period}</p>
        <button type="button" onClick={onOpen} aria-haspopup="dialog" aria-label={`Learn more about ${experienceItems[index].title} at ${experienceItems[index].organization}`} className="relative mt-[calc(10*var(--u))] grid h-[calc(33*var(--u))] w-[calc(119*var(--u))] cursor-pointer place-items-center rounded font-project text-[calc(10*var(--u))] font-medium after:absolute after:inset-y-[min(0px,calc((33*var(--u)_-_44px)/2))] after:inset-x-0 hover:brightness-125 max-[899px]:mt-2 max-[899px]:h-11 max-[899px]:w-30 max-[899px]:text-xs max-[899px]:after:inset-y-0">
          <Picture name="28c7bf50b011c2a6.svg" alt="" className="pointer-events-none absolute inset-0 size-full" />
          <span className="relative">LEARN MORE</span>
        </button>
      </div>
    </article>
  )
}

const skillDiscs: Art[] = [
  ...[853,908,963,1021,1073,1128,1183].map((x): Art => ['02170aa756473e4c.svg',x,1914,44,44]),
  ...[881,941,993,1048,1107,1162].map((x): Art => ['02170aa756473e4c.svg',x,1975,44,44]),
]
const skillSymbols: Art[] = [
  ['27917a3dd8f64854.png',865,1922,21,28], ['3fc0208b55982f49.png',914,1922,32,28],
  ['c2f68a329f69a83f.png',969,1921,32,31], ['8c31d29df753d1a1.png',1027,1926,32,21],
  ['2e95bf43f13f2811.png',1082,1922,26,25], ['2ff02117229dec03.png',1137,1924,26,25],
  ['639a161173daa3a7.png',1192,1924,26,25], ['a77ebe0f2131b4dc.png',890,1985,26,25],
  ['151089c2e9163f66.png',1002,1984,26,26], ['41e7ff39edbd45cd.png',1057,1985,26,25],
  ['1a1437a56af98503.png',1110,1992,39,11], ['ca1627b64683bf6c.png',1167,1992,37,9],
]
const skillLines: Art[] = [
  ['3d39c544c4be2ed3.svg',1059.07,1999.17,123.3,277.83], ['a3f359b2c6d16510.svg',1049.51,2016.15,71.36,270.35],
  ['f8622d15d5bd5249.svg',1034,2015,35.48,291.5], ['c314a0f02473d085.svg',901.13,2008.67,118.81,300.83,'scaleX(-1)'],
  ['4214d904556e549c.svg',962.63,2008.66,66.98,310.34,'scaleX(-1)'], ['81e88e161af3d61b.svg',1011.52,2012,21.98,313,'scaleX(-1)'],
  ['ddd7573451e21d5a.svg',779,2241,542,330],
]
const orbitalMarks = [
  ['d0fdb8c4d30c9044.svg',72.27,53.46,1.02,.48], ['9fb91dd672de0625.svg',69.14,52.77,.66,.35],
  ['0a12891015491549.svg',74.60,54.65,.80,.51], ['7c8eedd62b911d6b.svg',68.89,56.64,.55,.44],
  ['324fa0898484eb4d.svg',71.92,55.10,.69,.36], ['d05217fd2ba4a83b.svg',66.01,52.94,1.03,.26],
  ['6b2657290ed8b460.svg',36.26,54.42,.71,.39], ['9beaa96279e2ac9d.svg',31.62,55.98,.65,.46],
  ['ebef7b258a233745.svg',39.65,52.30,.60,.33], ['9657472edd014d0a.svg',34.34,53.14,.64,.34],
  ['da91ffba62b189c2.svg',36.67,56.19,1.09,.43],
] as const
const orbit: Art[] = [
  ['f65538048334f2f7.svg',948,2265,180,180], ['f3b6c1350964a4a7.svg',986.36,2297.82,104.15,118],
  ['8cd6152e2ff23903.svg',598,2274,881,269], ['736a616aa7f439fe.svg',661,2274,764,269],
  ['576eaa94508fb886.svg',706,2274,695,269], ['53f3e9fee8821676.svg',890,2202,306,275],
  ...orbitalMarks.map(([name,x,y,w,h]): Art => [name,x*19.8,y*44,w*19.8,h*44]),
]

function Skills() {
  const place = ([name, x, y, w, h, transform]: Art): Art => [name, x - 598, y - 1914, w, h, transform]
  return (
    <section aria-label="Skills and collaboration" className="mt-[calc(160*var(--u))] text-center max-[899px]:mt-20">
      <h2 className="text-[calc(24*var(--u))] leading-[1.29] tracking-[.02em] max-[899px]:text-xl">
        I'm learning to build with <span className="text-[#a362ff]">purpose</span>
      </h2>
      <p className="text-[calc(17*var(--u))] leading-[1.82] tracking-[.02em] max-[899px]:mt-2 max-[899px]:text-sm">Foundations: C, Java, Python, HTML, CSS, JavaScript</p>
      <p className="mt-2 text-sm leading-relaxed text-[#ccd6f6]">Project technologies: React, TypeScript, Tailwind CSS, Node.js, Express.js, Javalin, MySQL, MongoDB, REST APIs, Razorpay</p>
      <p className="mt-2 text-sm leading-relaxed text-[#ccd6f6]">Tools and deployment: Git, GitHub, Vite, Figma, Netlify, Render</p>
      <p className="mt-2 text-sm leading-relaxed text-[#ccd6f6]">Practical experience: manual website testing, bug identification and reporting, UI/UX improvement recommendations</p>
      <div role="img" aria-label="Design and development tool icons flowing into an illuminated orbital illustration" className="relative mx-auto mt-[calc(35*var(--u))] h-[calc(629*var(--u))] w-[calc(900*var(--u))] max-[899px]:mt-6 max-[899px]:[--u:min(.75px,calc((100cqw_-_44px)/900))]">
        {skillLines.map((item) => <Layer item={place(item)} key={item[0]} />)}
        {skillDiscs.map((item) => <Layer item={place(item)} key={`${item[1]}-${item[2]}`} />)}
        <div aria-hidden className="absolute overflow-hidden mix-blend-lighten" style={box(348,75,33,15)}>
          <Picture name="d17188282ab8d7c6.png" alt="" className="absolute -left-[86.47%] -top-[120%] h-[346.67%] w-[275.96%] max-w-none" />
        </div>
        {skillSymbols.map((item, i) => <Layer item={place(item)} key={item[0]} className={i === 3 || i > 9 ? 'mix-blend-lighten object-cover' : 'object-cover'} />)}
        {orbit.map((item) => <Layer item={place(item)} key={item[0]} />)}
      </div>
    </section>
  )
}

type Project = {
  title: string
  purpose: string
  description: string
  technologies: string[]
  github?: string
  live?: string
  liveLabel?: string
  prototype?: boolean
  contribution?: string
  tools?: string[]
}

const projects: Project[] = [
  {
    title: 'Panuval – Library Management System',
    purpose: 'Replace manual library records with a centralized digital system.',
    description: 'Full-stack system for book and student management, book issuing and returns, a dashboard, and library management APIs.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Express.js', 'MySQL'],
    github: 'https://github.com/nareshkumar01062007-rgb/LibraryManagement-System',
    live: 'https://panuval.netlify.app/',
  },
  {
    title: 'AgentVerse – Interactive AI Learning Platform',
    purpose: 'Make AI agent concepts easier to understand through interactive learning.',
    description: 'Interactive games, visual explanations, learning and algorithm labs for five AI agent types, with educational Python code examples.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Lucide React'],
    github: 'https://github.com/nareshkumar01062007-rgb/AgentVerse',
    live: 'https://agentgames.netlify.app/',
  },
  {
    title: 'Namma BizHub – Business Platform',
    purpose: 'Help businesses showcase their work and establish an online presence.',
    description: 'Business and service showcase with projects, WhatsApp community integration, a contact and lead-generation interface, and light/dark themes.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Motion', 'Lucide React'],
    github: 'https://github.com/nareshkumar01062007-rgb/nammabuizhub',
    live: 'https://nammabuiz.netlify.app/',
  },
  {
    title: 'WayPoint – Campus Guide',
    purpose: 'Help students find campus locations and relevant information.',
    description: 'Team project with a campus directory, authentication, community discussions, comments, and issue reporting.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Java 21', 'Javalin', 'MySQL'],
    tools: ['Maven', 'Docker', 'JDBC', 'BCrypt'],
    contribution: 'My contribution: MySQL database management and backend deployment on Render.',
    github: 'https://github.com/nareshkumar01062007-rgb/WayPoint-Campus-Guide',
    live: 'https://waypoint-campus-guide.onrender.com',
  },
  {
    title: 'Dhana Foods – Online Food Ordering Platform',
    purpose: 'Enhance an existing food ordering platform for a real business.',
    description: 'Enhanced a full-stack application originally developed by a friend. Orders are stored and Razorpay integration is implemented.',
    contribution: 'My contribution: customer registration and authentication, Razorpay integration and signature verification, admin authentication and API security, dynamic products, cart persistence, dashboard analytics, mobile navigation, and deployment.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB Atlas', 'Razorpay', 'Netlify Functions'],
    github: 'https://github.com/nareshkumar01062007-rgb/dhana-foods',
    live: 'https://dhanafoods.netlify.app/',
  },
  {
    title: 'Bharathi Academy – Educational Website',
    purpose: 'Showcase my tuition centre and its educational offerings.',
    description: 'Individual project for courses, student achievers, branches, testimonials, gallery, contact and WhatsApp integration.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Motion', 'Lucide React'],
    live: 'https://bharathi-academy.netlify.app/',
  },
  {
    title: 'R.H Waste Paper Mart – Business Website',
    purpose: 'Give a local waste paper trading business a digital presence.',
    description: 'Website showcasing waste paper trading and recycling services.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'React Router', 'Motion', 'Lucide React'],
    github: 'https://github.com/nareshkumar01062007-rgb/waste-papermart',
    live: 'https://rh-wastepaper-mart.netlify.app/',
  },
  {
    title: 'MyTalk – Communication Learning Prototype',
    purpose: 'Explore transcript-based feedback and guided speaking practice.',
    description: 'Communication-learning prototype associated with the Hintro Campus Program, focused on guided speaking practice and transcript-based feedback.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    live: 'https://mytalkhintro.netlify.app/',
    prototype: true,
  },

  {
    title: 'Personal Portfolio',
    purpose: 'Present my projects, experience, and skills in one place.',
    description: 'A responsive portfolio website built with React and Vite.',
    technologies: ['React', 'Vite'],
    live: 'https://rjnareshkumar-portfolio.netlify.app/',
  },
  {
    title: 'Interactive Stopwatch',
    purpose: 'Practice building interactive browser applications.',
    description: 'A web stopwatch with timing controls and lap records.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    live: 'https://stop-watchweb.netlify.app/',
  },]

type Panel = { kind: 'experience'; index: number }

function ProjectCard({ project, featured = false }: { project: Project; featured?: boolean }) {
  return <article className={`group flex h-full flex-col overflow-hidden rounded-[15px] border border-[#513275] bg-[#1c1030] shadow-[4px_7px_26px_#0000001f] transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-[#aa70db] hover:shadow-[0_15px_40px_#00000040] ${featured ? 'md:flex-row' : ''}`}>
    <div role="img" aria-label={`Abstract purple project preview for ${project.title}`} className={`relative grid min-h-40 place-items-center overflow-hidden bg-[radial-gradient(circle_at_30%_30%,#72459b_0%,#351750_45%,#170b2a_100%)] p-6 text-center ${featured ? 'md:min-h-72 md:w-[42%] md:shrink-0' : ''}`}>
      <span aria-hidden="true" className="absolute -right-10 -top-12 size-44 rounded-full border border-[#c995ff]/30" />
      <span aria-hidden="true" className="absolute -bottom-16 -left-8 size-52 rounded-full border border-[#c995ff]/20" />
      <span className="relative max-w-[16rem] font-project-heading text-xl leading-snug font-semibold text-white">{project.title}</span>
    </div>
    <div className="flex flex-1 flex-col p-5 text-[#ccd6f6] sm:p-7">
      <p className="font-project-heading text-xs font-semibold uppercase tracking-widest text-[#c995ff]">{featured ? 'Featured project' : project.prototype ? 'Prototype' : 'Project'}</p>
      <h3 className="mt-3 font-project-heading text-xl font-semibold leading-snug text-white sm:text-2xl">{project.title}</h3>
      <p className="mt-3 font-project text-sm leading-relaxed text-[#e1d9eb]">{project.purpose}</p>
      <p className="mt-2 font-project text-sm leading-relaxed text-[#b9accb]">{project.description}</p>
      {project.contribution && <p className="mt-3 font-project text-sm leading-relaxed text-[#b9accb]">{project.contribution}</p>}
      {project.tools && <p className="mt-3 text-xs text-[#d9bbef]">Project tools: {project.tools.join(', ')}</p>}
      <ul aria-label="Technology stack" className="mt-5 flex list-none flex-wrap gap-2 p-0">{project.technologies.map(tech => <li key={tech} className="rounded-full border border-[#79539e] bg-[#321d4b] px-3 py-1 text-xs text-[#e7d7f5]">{tech}</li>)}</ul>
      <div className="mt-auto flex flex-wrap gap-3 pt-6 font-project text-sm font-medium">
        {project.github && <a className="inline-flex min-h-11 items-center rounded-lg border border-[#8c68ad] px-4 text-white transition-colors hover:bg-[#3c225b] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c995ff]" href={project.github} target="_blank" rel="noopener noreferrer" aria-label={`View code for ${project.title} on GitHub`}>View Code ↗</a>}
        {project.live && <a className="inline-flex min-h-11 items-center rounded-lg bg-[#683b93] px-4 text-white transition-colors hover:bg-[#814aad] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c995ff]" href={project.live} target="_blank" rel="noopener noreferrer" aria-label={`${project.liveLabel ?? 'Live Demo'} for ${project.title} (opens in a new tab)`}>{project.liveLabel ?? 'Live Demo'} ↗</a>}
      </div>
    </div>
  </article>
}

function App() {
  const [panel, setPanel] = useState<Panel | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLElement | null>(null)
  const open = (next: Panel) => {
    trigger.current = document.activeElement instanceof HTMLElement ? document.activeElement : null
    setPanel(next)
    dialog.current?.showModal()
  }
  const close = () => dialog.current?.close()

  return (
    <div id="home" className="@container min-h-dvh bg-[#11071f] font-portfolio text-white">
      <div className="relative mx-auto max-w-[1980px] overflow-x-clip [--u:1px] max-[899px]:[--u:.58px]">
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 top-[calc(102*var(--u))] hidden bg-top bg-no-repeat min-[900px]:block" style={{ backgroundImage: url('fcf6b2b57ba79f2a.svg'), backgroundSize: `${unit(1990)} ${unit(4298)}`, backgroundPositionX: `calc(50% - ${unit(5)})` }} />
        <header className="relative bg-[#1a0b2e] shadow-[0_6px_22px_-3px_#0000001a]">
          <nav aria-label="Main navigation" className="mx-auto flex h-[calc(113*var(--u))] w-[min(1168px,calc(100%_-_48px))] items-center justify-between max-[899px]:h-16 max-[899px]:w-[calc(100%_-_40px)]">
            <a href="#home" aria-label="Portfolio home" className="ml-[calc(15*var(--u))] grid size-[max(44px,calc(78*var(--u)))] place-items-center rounded max-[899px]:ml-0">
              <span className="text-2xl font-bold text-[#c995ff]">NK.</span>
            </a>
            <div className="flex items-center gap-[calc(169*var(--u))] max-[899px]:gap-4">
              {[['Home', '#home'], ['About', '#about'], ['Projects', '#lab']].map(([label, href]) => (
                <a href={href} key={href} className="grid min-h-11 min-w-11 place-items-center rounded font-navigation text-[max(14px,calc(20*var(--u)))] font-semibold tracking-[.02em] transition-colors hover:text-[#c995ff]">{label}</a>
              ))}
            </div>
          </nav>
        </header>
        <main className="relative mx-auto w-[min(1168px,calc(100%_-_48px))] max-[899px]:w-[calc(100%_-_40px)]">
          <section aria-label="Introduction" className="relative mt-[calc(107*var(--u))] h-[calc(445*var(--u))] max-[899px]:mt-9 max-[899px]:flex max-[899px]:h-auto max-[899px]:min-h-45 max-[899px]:items-center max-[389px]:flex-col">
            <div className="absolute inset-0 max-[899px]:relative max-[899px]:h-[calc(350*var(--u))] max-[899px]:w-[calc(260*var(--u))] max-[899px]:shrink-0">
              <Layer item={['621877e59431a4f8.svg',-75,0,385,431]} />
              <Layer item={['48cdfb26f51cf42e.svg',1,85.96,258,259]} />
              <Layer item={['profile.jpg',49,91.68,165,223]} className="object-cover" alt="Portrait of Naresh Kumar R J" />
              <Layer item={['a2a98135dad71925.svg',158.44,22.01,91.782,81.857,'scaleY(-1) rotate(-148.29deg)']} className="max-[389px]:hidden" />
            </div>
            <div className="relative ml-[calc(267*var(--u))] pt-[calc(23*var(--u))] max-[899px]:ml-1 max-[899px]:pt-0 max-[389px]:ml-0 max-[389px]:-mt-3 max-[389px]:self-start">
              <p className="-ml-[calc(20*var(--u))] text-[calc(19*var(--u))] leading-[1.4] tracking-[-.026em] max-[899px]:ml-0 max-[899px]:text-sm">Hello! I Am <span className="text-[#7127ba] max-[899px]:text-[#be87f8]">Naresh Kumar R J</span></p>
              <div className="relative mt-[calc(85*var(--u))] max-[899px]:mt-7">
                <p className="text-[calc(17*var(--u))] tracking-[.02em] underline max-[899px]:text-sm">An AIML student who</p>
                <h2 className="mt-[calc(4*var(--u))] text-[calc(50*var(--u))] leading-[1.22] tracking-[.02em] max-[899px]:text-[clamp(1.35rem,4.6vw,2.5rem)]">
                  Builds ideas<br />into <span className="relative text-[#7127ba] max-[899px]:text-[#be87f8]">projects</span>...
                </h2>
                <p className="mt-[calc(4*var(--u))] text-[calc(11*var(--u))] tracking-[.02em] max-[899px]:mt-2 max-[899px]:text-sm">Learning by building practical web projects.</p>
              </div>
            </div>
          </section>

          <section id="about" className="relative min-h-[calc(472*var(--u))] scroll-mt-6 pl-[calc(14*var(--u))] max-[899px]:mt-13 max-[899px]:min-h-0 max-[899px]:pl-0">
            <h1 className="text-[calc(50*var(--u))] leading-[1.6] tracking-[.02em] max-[899px]:text-[clamp(1.7rem,5.7vw,2.6rem)] max-[899px]:leading-tight">I'm a Web Developer.<span aria-hidden="true">|</span></h1>
            <p className="mt-2 text-[calc(21*var(--u))] text-[#cba4fc] max-[899px]:text-sm">B.Tech Artificial Intelligence & Machine Learning · Rajalakshmi Engineering College</p>
            <div className="mt-[calc(45*var(--u))] max-w-[calc(905*var(--u))] space-y-4 text-[calc(19*var(--u))] leading-[1.7] max-[899px]:mt-6 max-[899px]:text-base">
              <p>I'm Naresh Kumar, a second-year B.Tech student specializing in Artificial Intelligence and Machine Learning, with a strong interest in Full Stack Web Development.</p>
              <p>I enjoy building practical web applications and turning ideas into functional, user-friendly digital experiences. I work with HTML, CSS, JavaScript, Python, and C, while continuously improving my skills in modern web technologies and application development.</p>
              <p>Through academic and personal projects, I've been gaining hands-on experience in frontend development, backend integration, database management, and problem-solving. I'm eager to learn and contribute to meaningful projects.</p>
            </div>
          </section>

          <section aria-labelledby="work-title" className="relative isolate pl-[calc(3*var(--u))] max-[899px]:mt-16 max-[899px]:pl-0">
            <Layer item={['49ac9d70680bd91d.svg',279,-115,625,700]} className="max-[899px]:left-1/2! max-[899px]:-translate-x-1/2" />
            <h2 id="work-title" className="relative pl-[calc(5*var(--u))] text-[calc(40*var(--u))] leading-[1.6] tracking-[.02em] max-[899px]:pl-0 max-[899px]:text-3xl">Experience</h2>
            <div className="relative mt-[calc(50*var(--u))] grid grid-cols-2 gap-x-[calc(20*var(--u))] gap-y-[calc(17*var(--u))] max-[899px]:mt-5 max-[899px]:gap-3 max-[639px]:grid-cols-1">
              {experiences.map((entry, index) => <ExperienceCard key={entry.art[0]} entry={entry} index={index} onOpen={() => open({ kind: 'experience', index })} />)}
            </div>
            <p className="relative mt-5 text-sm leading-relaxed text-[#ccd6f6]">Additional web development assignments: responsive landing page, stopwatch application, personal portfolio, and R.H Waste Paper Mart website.</p>
          </section>

          <section id="education" className="mt-24 scroll-mt-8 max-[899px]:mt-16">
            <h2 className="text-[calc(40*var(--u))] max-[899px]:text-3xl">Education</h2>
            <p className="mt-5 text-lg text-[#ccd6f6]">Rajalakshmi Engineering College · B.Tech Artificial Intelligence and Machine Learning</p>
            <p className="mt-2 text-sm text-[#c995ff]">2025–2029 · Second year · CGPA 8.47</p>
          </section>
          <section aria-label="School education" className="mt-5 text-sm text-[#ccd6f6]">
            <p>Don Bosco Matriculation Higher Secondary School · Class XII: 95.6% · School second rank</p>
            <p className="mt-2">Computer Science and Tamil subject topper · Tamil: 99 marks</p>
            <p className="mt-2">Class X: 94.5% · School third place</p>
          </section>
          <Skills />
          <section id="lab" aria-labelledby="projects-title" className="mt-[calc(150*var(--u))] scroll-mt-6 max-[899px]:mt-20">
            <h2 id="projects-title" className="mb-8 text-[calc(40*var(--u))] max-[899px]:text-3xl">Projects</h2>
            <div className="grid gap-6">{projects.slice(0, 2).map(project => <ProjectCard key={project.title} project={project} featured />)}</div>
            <h3 className="mb-5 mt-14 font-project-heading text-xl text-[#ccd6f6]">More projects</h3>
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">{projects.slice(2).map(project => <ProjectCard key={project.title} project={project} />)}</div>
          </section>

          <section id="certifications" className="mt-24 scroll-mt-8 max-[899px]:mt-16">
            <h2 className="text-[calc(40*var(--u))] max-[899px]:text-3xl">Certifications</h2>
            <div className="mt-6 grid grid-cols-2 gap-5 max-[639px]:grid-cols-1">
              <a className="rounded-xl border border-[#654193] bg-[#231633] p-5 hover:border-[#c995ff] focus-visible:outline" href="/prodigy-certificate.jpeg" target="_blank" rel="noreferrer"><span className="text-lg">Web Development Internship — Prodigy InfoTech</span><span className="mt-3 block text-sm text-[#c995ff]">View certificate ↗</span></a>
              <a className="rounded-xl border border-[#654193] bg-[#231633] p-5 hover:border-[#c995ff] focus-visible:outline" href="/inamigos-certificate.jpeg" target="_blank" rel="noreferrer"><span className="text-lg">Web Development Internship — InAmigos Foundation</span><span className="mt-3 block text-sm text-[#c995ff]">View certificate ↗</span></a>
              <a className="rounded-xl border border-[#654193] bg-[#231633] p-5 hover:border-[#c995ff] focus-visible:outline" href="https://www.guvi.in/share-certificate/z7VI75J4L08K91s703" target="_blank" rel="noreferrer"><span className="text-lg">Build & Deploy AI Apps with Google AI Studio — GUVI | HCL</span><span className="mt-3 block text-sm text-[#c995ff]">Verify certificate ↗</span></a>
              <a className="rounded-xl border border-[#654193] bg-[#231633] p-5 hover:border-[#c995ff] focus-visible:outline" href="https://www.guvi.in/share-certificate/K676f67H72T124uV1A" target="_blank" rel="noreferrer"><span className="text-lg">Python — IITM Pravartak Certified · GUVI | HCL</span><span className="mt-3 block text-sm text-[#c995ff]">Verify certificate ↗</span></a>
              <a className="rounded-xl border border-[#654193] bg-[#231633] p-5 hover:border-[#c995ff] focus-visible:outline" href="https://www.guvi.in/share-certificate/0C93yfm77L1356717H" target="_blank" rel="noreferrer"><span className="text-lg">C Programming for Beginners — GUVI | HCL</span><span className="mt-3 block text-sm text-[#c995ff]">Verify certificate ↗</span></a>
              <a className="rounded-xl border border-[#654193] bg-[#231633] p-5 hover:border-[#c995ff] focus-visible:outline" href="https://www.guvi.in/share-certificate/7B17e3R28h383yk89r" target="_blank" rel="noreferrer"><span className="text-lg">HTML & CSS in Tamil — GUVI | HCL</span><span className="mt-3 block text-sm text-[#c995ff]">Verify certificate ↗</span></a>
              <a className="rounded-xl border border-[#654193] bg-[#231633] p-5 hover:border-[#c995ff] focus-visible:outline" href="/chatbot-python-certificate.jpeg" target="_blank" rel="noreferrer"><span className="text-lg">Building a Chatbot Using Python — GUVI | HCL</span><span className="mt-3 block text-sm text-[#c995ff]">View certificate ↗</span></a>
              <a className="rounded-xl border border-[#654193] bg-[#231633] p-5 hover:border-[#c995ff] focus-visible:outline" href="/java-programming-certificate.jpeg" target="_blank" rel="noreferrer"><span className="text-lg">Java Programming for Beginners — Simplilearn SkillUp</span><span className="mt-3 block text-sm text-[#c995ff]">View certificate ↗</span></a>
            </div>
          </section>
          <footer className="mt-[calc(252*var(--u))] pb-[calc(219*var(--u))] max-[899px]:mt-20 max-[899px]:pb-16">
            <h2 className="text-[calc(25*var(--u))] leading-[1.6] tracking-[.02em] max-[899px]:text-2xl">Contact</h2>
            <p className="mt-[calc(72*var(--u))] max-w-[calc(720*var(--u))] text-[calc(15*var(--u))] leading-[1.8] tracking-[.02em] max-[899px]:mt-4 max-[899px]:max-w-lg max-[899px]:text-sm">
              I'm open to internships in software development and AI/ML. Reach out if my projects and skills are relevant to your team.
            </p>
            <a href="mailto:nareshkumarrj84@gmail.com" className="mt-[calc(21*var(--u))] inline-flex min-h-11 items-center rounded text-[calc(15*var(--u))] tracking-[.02em] hover:underline max-[899px]:text-sm">nareshkumarrj84@gmail.com</a>
            <a href="tel:+918148275107" className="mt-2 block w-fit rounded text-sm text-[#ccd6f6] hover:underline">+91 8148275107</a>
            <div className="mt-5 flex gap-6 text-sm text-[#c995ff]"><a href="https://github.com/nareshkumar01062007-rgb" target="_blank" rel="noreferrer">GitHub ↗</a><a href="https://www.linkedin.com/in/naresh-kumar-r-j-a6a89a38a/" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="/nareshwebdev-a7e98687.pdf" target="_blank" rel="noreferrer">View résumé ↗</a></div>
          </footer>
        </main>
      </div>

      <dialog ref={dialog} aria-labelledby="panel-title" onClose={() => { setPanel(null); trigger.current?.focus() }} onClick={(event) => { if (event.target === event.currentTarget) close() }} className="m-auto max-h-[85dvh] w-[min(92vw,42rem)] overflow-auto rounded-2xl border border-[#693b93] bg-[#1a0b2e] p-0 text-white shadow-2xl backdrop:bg-[#08040de0] open:animate-[panel-enter_.22s_ease-out]">
        <div className="p-5 sm:p-7">
          <div className="flex items-center justify-between gap-4">
            <h2 id="panel-title" className="text-xl sm:text-2xl">{panel ? experienceItems[panel.index].title : ''}</h2>
            <button autoFocus type="button" onClick={close} className="min-h-11 cursor-pointer rounded-lg px-3 text-sm hover:bg-white/10">Close</button>
          </div>
          {panel?.kind === 'experience' && (
            <div className="mt-4 flex items-center gap-4">
              <Picture key={panel.index} name={experiences[panel.index].art[0]} alt="" className="size-20 shrink-0 object-contain" />
              <div className="text-sm leading-relaxed"><p>{experienceItems[panel.index].organization} · {experienceItems[panel.index].period}</p><p className="mt-2">{experienceItems[panel.index].description}</p>{experienceItems[panel.index].certificate && <a className="mt-3 inline-block text-[#c995ff] underline" href={experienceItems[panel.index].certificate} target="_blank" rel="noreferrer">View certificate ↗</a>}</div>
            </div>
          )}
        </div>
      </dialog>
    </div>
  )
}

export default App
