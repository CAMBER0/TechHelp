import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';

type IconName = 'home' | 'book' | 'practice' | 'settings' | 'play' | 'bolt';
type PageName = 'Home' | 'Lessons' | 'Practice' | 'Settings';

type LessonUnit = {
  title: string;
  content: string[];
  activity: string;
  takeaway: string;
};

type Lesson = {
  id: number;
  title: string;
  category: string;
  description: string;
  duration: number;
  units: LessonUnit[];
};

const icons: Record<IconName, React.ReactElement> = {
  home: <><path d="m3 9 9-6 9 6" /><path d="M5 8v12h14V8" /><path d="M9 20v-6h6v6" /></>,
  book: <><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z" /><path d="M4 5.5v16" /><path d="M8 7h8" /></>,
  practice: <><path d="M12 3v18M3 12h18" /><circle cx="12" cy="12" r="8" /></>,
  settings: <><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-1.7 1.7-.06-.06a1.7 1.7 0 0 0-1.88-.34 1.7 1.7 0 0 0-1.03 1.55V20h-2.4v-.21a1.7 1.7 0 0 0-1.03-1.55 1.7 1.7 0 0 0-1.88.34l-.06.06-1.7-1.7.06-.06A1.7 1.7 0 0 0 8.4 15a1.7 1.7 0 0 0-1.55-1.03H6v-2.4h.21A1.7 1.7 0 0 0 7.76 10a1.7 1.7 0 0 0-.34-1.88l-.06-.06 1.7-1.7.06.06A1.7 1.7 0 0 0 11 6.76a1.7 1.7 0 0 0 1.03-1.55V5h2.4v.21A1.7 1.7 0 0 0 15.46 6.76a1.7 1.7 0 0 0 1.88-.34l.06-.06 1.7 1.7-.06.06A1.7 1.7 0 0 0 18.7 10a1.7 1.7 0 0 0 1.55 1.03h.21v2.4h-.21A1.7 1.7 0 0 0 19.4 15z" /></>,
  play: <path d="m8 5 11 7-11 7z" />,
  bolt: <path d="m13 2-9 12h7l-1 8 9-12h-7z" />,
};

const lessons: Lesson[] = [
  {
    id: 1,
    title: 'Navigate the web with confidence',
    category: 'Everyday tools',
    description: 'Learn the essentials of searching and browsing safely.',
    duration: 12,
    units: [
      {
        title: 'Search for what you need',
        content: [
          'A search engine looks through its index of web pages and returns pages related to the words you enter. Start with the main topic, then add a detail if the results are too broad. For example, “bus times” is broad; “bus times Central Station Sunday” is more specific.',
          'Put an exact phrase in quotation marks when you want those words together. You can also add a place, date, or product name. Search results are ranked by many signals, so the first result is not automatically the most trustworthy or useful.',
        ],
        activity: 'Try searching for opening hours for a public place near you. Add the town or neighbourhood to narrow the results.',
        takeaway: 'A few clear keywords and a useful detail usually make a search more effective.',
      },
      {
        title: 'Read search results carefully',
        content: [
          'A result usually shows a page title, a short description, and a web address. Read all three before opening it. The address can help you recognize whether a page belongs to the organization you meant to find.',
          'Some search engines label paid placements as “Sponsored” or “Ad”. These can be legitimate, but they are advertisements, not an endorsement. If you are unsure, look for the organization’s official site or use a bookmark you already trust.',
        ],
        activity: 'Look at a set of search results and identify which entries are marked as ads. Compare the displayed web addresses before choosing one.',
        takeaway: 'Check the title and address, and remember that a top result is not a guarantee of quality.',
      },
      {
        title: 'Browse and share information safely',
        content: [
          'HTTPS in a web address means the connection between your browser and that site is encrypted. It does not prove that the site itself is honest, so still check the address and be cautious with unexpected requests.',
          'Only enter personal or payment information when you intended to visit the site and understand why it needs the information. Avoid downloading files you did not ask for. If a page suddenly shows alarming warnings or demands urgent action, close it rather than following its instructions.',
        ],
        activity: 'Open a familiar website and find its address bar. Notice the spelling of the site name and whether the connection uses HTTPS.',
        takeaway: 'Encryption protects a connection; it does not replace checking that you are on the right website.',
      },
    ],
  },
  {
    id: 2,
    title: 'Your personal security toolkit',
    category: 'Staying secure',
    description: 'Simple habits that help keep your accounts protected.',
    duration: 18,
    units: [
      {
        title: 'Create stronger passwords',
        content: [
          'A password should be difficult for someone else to guess and different for every important account. Reusing a password is risky: if one site is breached, someone may try the same password on your email, banking, or other accounts.',
          'Long passwords are generally stronger. A passphrase made from several unrelated words can be easier to remember than a short string of complicated characters. A reputable password manager can generate and store unique passwords for you.',
        ],
        activity: 'Think of one account where you still reuse a password. Plan to replace it with a unique password or passphrase, starting with your email account.',
        takeaway: 'Use a unique, long password for each account; never share it with someone who contacts you.',
      },
      {
        title: 'Add a second sign-in check',
        content: [
          'Two-step verification (also called multi-factor authentication) asks for another proof of identity after your password. This could be an approval prompt, a security key, or a one-time code. It can stop someone signing in with only a stolen password.',
          'Turn it on in the account’s official security settings. Save any recovery codes somewhere private and secure. Never tell a caller or message sender a one-time code—even if they claim they need it to protect your account.',
        ],
        activity: 'Choose an account you use often and look in its settings for “Security”, “Two-step verification”, or “Multi-factor authentication”. You can review the options without changing them.',
        takeaway: 'A sign-in code is private. Treat it like a temporary password and do not give it to anyone.',
      },
      {
        title: 'Spot suspicious messages',
        content: [
          'Scam messages often create urgency, ask for secrecy, or promise something unexpected. The sender’s name can be copied, and a familiar logo does not prove a message is genuine. Be especially careful with requests for money, passwords, codes, or payment details.',
          'Do not use a link or phone number in a message you are unsure about. Contact the person or organization through a number, app, or website you already know is genuine. You can also report and delete suspicious messages.',
        ],
        activity: 'Before acting on a surprising message, pause and ask: Was I expecting it? Is it pressuring me? Can I verify it another way?',
        takeaway: 'Pause, verify using a separate trusted channel, and do not share passwords or sign-in codes.',
      },
    ],
  },
  {
    id: 3,
    title: 'Make video calls feel easy',
    category: 'Communication',
    description: 'Join a call, check your camera, and stay in touch.',
    duration: 10,
    units: [
      {
        title: 'Get ready for a call',
        content: [
          'Video calls use an app or a web page to connect people. You usually need a device with an internet connection, a microphone, and optionally a camera. Headphones can make it easier to hear and can reduce echo.',
          'Use a meeting link from someone you trust. Open it a few minutes early so you have time to check the app. Your browser or device may ask permission to use the microphone or camera; allow access only if you intend to use those features in the call.',
        ],
        activity: 'Before your next call, find the microphone and camera controls on the screen. Check that you know how to turn them off.',
        takeaway: 'Join using a link you expected, and check your camera and microphone before the meeting starts.',
      },
      {
        title: 'Join and use the controls',
        content: [
          'Most meeting apps show a preview before you join. You can choose a display name and decide whether your camera or microphone starts on. Select “Join” or “Ask to join” when you are ready.',
          'During a call, the microphone button mutes or unmutes your sound, while the camera button controls your video. A red line or slash often means a feature is off. You can also use chat to share a short message with the group.',
        ],
        activity: 'If your meeting app offers a test call, use it to check your speakers, microphone, and camera without joining a real meeting.',
        takeaway: 'You control when your camera and microphone are on, both before and during a call.',
      },
      {
        title: 'Fix common call problems',
        content: [
          'If you cannot hear others, check your device volume and make sure the app is using the correct speaker. If they cannot hear you, check that you are not muted and that the app has microphone permission.',
          'A weak or busy internet connection can make audio break up or video freeze. Moving closer to your Wi-Fi router or turning off other high-bandwidth activities may help. If the call stops, use the same trusted link to rejoin.',
        ],
        activity: 'Practice describing one thing you would check if you could not hear a caller: volume, selected speaker, or the app’s audio settings.',
        takeaway: 'Check mute, volume, device selection, and connection before assuming the call is broken.',
      },
    ],
  },
  {
    id: 4,
    title: 'Find and organize your files',
    category: 'Everyday tools',
    description: 'A simple system for saving and finding documents.',
    duration: 15,
    units: [
      {
        title: 'Understand files and folders',
        content: [
          'A file is one item, such as a photo, letter, or spreadsheet. A folder is a container that helps group files. Most devices already provide folders such as Documents, Pictures, and Downloads.',
          'Choose a few folders that match how you think about your things. For example, you could keep household documents together and create a subfolder for bills. A simple structure is usually easier to maintain than many nested folders.',
        ],
        activity: 'Look at the folders on your device. Identify one place where you would expect to find a photo and one place where you would save a letter.',
        takeaway: 'Folders are containers—use a small, familiar set so you can find items again.',
      },
      {
        title: 'Name and find your files',
        content: [
          'A descriptive file name tells you what the item is without opening it. “Water bill May 2026” is more useful than “scan001”. For a group of similar files, putting the date first can keep them in order.',
          'If you cannot remember where a file is, use your device’s search tool. Search for a word in the file name, or filter by file type or date if those options are available. Recent files can also help you return to something you just opened.',
        ],
        activity: 'Choose one file with a vague name and rename it with a clear subject and date. Avoid moving or renaming files used by an app if you are unsure what they do.',
        takeaway: 'Clear names make files easier to scan, sort, and find with search.',
      },
      {
        title: 'Downloads, sharing, and backups',
        content: [
          'Files downloaded from a browser or email often go to the Downloads folder. Before opening an attachment, make sure you expected it and recognize who sent it. If you are unsure, confirm with the sender using another method.',
          'When sharing a file, check who can access it and whether they can edit it. A backup is an extra copy kept somewhere separate, such as a trusted cloud service or an external drive. Backups help if a device is lost or damaged, but they should also be protected.',
        ],
        activity: 'Find the Downloads folder and review its contents. Keep files you recognize, and remove items you no longer need only when you are sure they are safe to delete.',
        takeaway: 'Check downloads before opening, share only with intended people, and keep a separate backup of important files.',
      },
    ],
  },
];

const questions = [
  {
    prompt: 'You receive an unexpected email asking you to sign in. What is the safest first step?',
    options: [
      'Click the link and check where it takes you',
      'Open the service using its usual app or saved address',
      'Reply with a question about the email',
    ],
    answer: 1,
    explanation: 'Going to the service directly avoids relying on links in unexpected messages.',
  },
  {
    prompt: 'A website asks for your password over the phone. What should you do?',
    options: [
      'Share it if the caller knows your name',
      'Share only part of the password',
      'Do not share it; contact the organization using an official number',
    ],
    answer: 2,
    explanation: 'Legitimate support teams should not ask you to reveal your password.',
  },
  {
    prompt: 'Which password is the strongest choice?',
    options: [
      'A long, unique passphrase you do not use elsewhere',
      'Your pet’s name with the year added',
      'The same password you use for your email',
    ],
    answer: 0,
    explanation: 'A long, unique password is harder to guess and limits the impact of a data breach.',
  },
];

function Icon({ name }: { name: IconName }) {
  return <span className="icon" aria-hidden="true"><svg viewBox="0 0 24 24">{icons[name]}</svg></span>;
}

function PageHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return <header className="page-heading">
    <div className="eyebrow">{eyebrow}</div>
    <h1>{title}</h1>
    <p>{description}</p>
  </header>;
}

function App() {
  const [activePage, setActivePage] = useState<PageName>('Home');
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [selectedUnitIndex, setSelectedUnitIndex] = useState<number | null>(null);
  const [completedUnits, setCompletedUnits] = useState<Record<number, number[]>>({ 1: [], 2: [], 3: [], 4: [] });
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [displayName, setDisplayName] = useState('Cormac Waterford');
  const [remindersEnabled, setRemindersEnabled] = useState(true);
  const [preferencesSaved, setPreferencesSaved] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const navItems: [PageName, IconName][] = [
    ['Home', 'home'],
    ['Lessons', 'book'],
    ['Practice', 'practice'],
    ['Settings', 'settings'],
  ];

  function openPage(page: PageName) {
    setActivePage(page);
    setSelectedLesson(null);
    setSelectedUnitIndex(null);
    setProfileOpen(false);
  }

  function openLesson(lesson: Lesson) {
    setActivePage('Lessons');
    setSelectedLesson(lesson);
    setSelectedUnitIndex(null);
    setProfileOpen(false);
  }

  function getProgress(lesson: Lesson) {
    return Math.round(((completedUnits[lesson.id] || []).length / lesson.units.length) * 100);
  }

  function openUnit(index: number) {
    setSelectedUnitIndex(index);
  }

  function completeCurrentUnit() {
    if (!selectedLesson || selectedUnitIndex === null) return;

    const lesson = selectedLesson;
    const unitIndex = selectedUnitIndex;
    const completed = completedUnits[lesson.id] || [];
    const updated = completed.includes(unitIndex) ? completed : [...completed, unitIndex];

    setCompletedUnits((current) => ({ ...current, [lesson.id]: updated }));
    setSelectedUnitIndex(unitIndex === lesson.units.length - 1 ? null : unitIndex + 1);
  }

  function renderHome() {
    return <>
      <section className="hero">
        <div className="eyebrow">Welcome back, {displayName.split(' ')[0]}</div>
        <h1>Build your confidence in the <em>digital world.</em></h1>
        <p>Small steps. Clear explanations. A smarter way to make technology work for you.</p>
      </section>
      <section aria-labelledby="continue-learning">
        <div className="section-header">
          <h2 id="continue-learning">{lessons.some((lesson) => getProgress(lesson) > 0) ? 'Continue learning' : 'Start learning'}</h2>
          <button className="text-button" onClick={() => openPage('Lessons')}>View all lessons</button>
        </div>
        <div className="lesson-grid">
          {lessons.slice(0, 2).map((lesson, index) => (
            <article className="lesson-card" key={lesson.id}>
              <div className="card-top">
                <span className="module">Module 0{index + 1} / {lesson.category}</span>
                <span className="card-number">0{index + 1}</span>
              </div>
              <h3>{lesson.title}</h3>
              <p>{lesson.description}</p>
              <div className="progress-line"><span style={{ width: `${getProgress(lesson)}%` }} /></div>
              <div className="progress-meta">
                <span>{getProgress(lesson)}% complete</span>
                <span>{lesson.duration} min</span>
              </div>
              <button className="small-button" onClick={() => openLesson(lesson)}>
                {getProgress(lesson) ? 'Continue lesson' : 'Start lesson'}
              </button>
            </article>
          ))}
        </div>
      </section>
      <section>
        <div className="section-header"><h2>Jump back in</h2></div>
        <div className="quick-actions">
          <button className="action-button" onClick={() => openPage('Lessons')}>
            <span className="action-icon"><Icon name="play" /></span>
            <span><strong>Explore lessons</strong><span>Follow your learning path</span></span>
          </button>
          <button className="action-button" onClick={() => openPage('Practice')}>
            <span className="action-icon"><Icon name="bolt" /></span>
            <span><strong>Practice skills</strong><span>Put your skills to work</span></span>
          </button>
        </div>
      </section>
    </>;
  }

  function renderLessons() {
    if (selectedLesson) {
      const lessonProgress = getProgress(selectedLesson);

      if (selectedUnitIndex !== null) {
        const unit = selectedLesson.units[selectedUnitIndex];
        const isCompleted = (completedUnits[selectedLesson.id] || []).includes(selectedUnitIndex);
        const isLastUnit = selectedUnitIndex === selectedLesson.units.length - 1;

        return <section>
          <button className="text-button back-button" onClick={() => setSelectedUnitIndex(null)}>← Course outline</button>
          <PageHeading
            eyebrow={`${selectedLesson.title} / Unit ${selectedUnitIndex + 1} of ${selectedLesson.units.length}`}
            title={unit.title}
            description={selectedLesson.description}
          />
          <div className="lesson-detail">
            <div className="detail-meta">
              <span>Unit {selectedUnitIndex + 1} of {selectedLesson.units.length}</span>
              <span>{lessonProgress}% course progress</span>
            </div>
            <div className="unit-reading">
              {unit.content.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
            <div className="unit-activity">
              <span className="module">Try it yourself</span>
              <p>{unit.activity}</p>
            </div>
            <div className="lesson-takeaway"><strong>Key point</strong><p>{unit.takeaway}</p></div>
            <div className="unit-navigation">
              <button
                className="secondary-button"
                onClick={() => setSelectedUnitIndex((current) => Math.max(0, (current || 0) - 1))}
                disabled={selectedUnitIndex === 0}
              >
                Previous unit
              </button>
              <button className="primary-button" onClick={completeCurrentUnit}>
                {isCompleted ? (isLastUnit ? 'Back to course outline' : 'Next unit') : (isLastUnit ? 'Complete lesson' : 'Mark complete & continue')}
              </button>
            </div>
          </div>
        </section>;
      }

      return <section>
        <button className="text-button back-button" onClick={() => setSelectedLesson(null)}>← All lessons</button>
        <PageHeading
          eyebrow={`Course / ${selectedLesson.category}`}
          title={selectedLesson.title}
          description={selectedLesson.description}
        />
        <div className="lesson-detail">
          <div className="detail-meta">
            <span>{selectedLesson.duration} minutes</span>
            <span>{selectedLesson.units.length} short units</span>
            <span>{lessonProgress}% complete</span>
          </div>
          <h2>Course outline</h2>
          <p>Work through the units in order, or open any unit to review it. Each one includes a short activity to try.</p>
          <ol className="lesson-steps unit-list">
            {selectedLesson.units.map((unit, index) => {
              const isCompleted = (completedUnits[selectedLesson.id] || []).includes(index);
              return <li key={unit.title}>
                <span>{isCompleted ? '✓' : String(index + 1).padStart(2, '0')}</span>
                <button className="unit-list-button" onClick={() => openUnit(index)}>
                  <span className="unit-list-copy">
                    <strong>{unit.title}</strong>
                    <small>Unit {index + 1} · 3–5 min</small>
                  </span>
                  <span className={`unit-status${isCompleted ? ' complete' : ''}`}>{isCompleted ? 'Review' : 'Open unit'}</span>
                </button>
              </li>;
            })}
          </ol>
          {lessonProgress === 100 && <div className="lesson-takeaway"><strong>Course complete</strong><p>You’ve completed every unit. Reopen any unit whenever you want a refresher.</p></div>}
        </div>
      </section>;
    }

    return <section>
      <PageHeading
        eyebrow="Your learning path"
        title="Lessons"
        description="Short, friendly guides to help you feel more at home with technology."
      />
      <div className="lesson-grid lesson-library">
        {lessons.map((lesson, index) => (
          <article className="lesson-card" key={lesson.id}>
            <div className="card-top">
              <span className="module">Module 0{index + 1} / {lesson.category}</span>
              <span className="card-number">0{index + 1}</span>
            </div>
            <h3>{lesson.title}</h3>
            <p>{lesson.description}</p>
            <div className="unit-count">{lesson.units.length} short units · {lesson.duration} min</div>
            <div className="progress-line"><span style={{ width: `${getProgress(lesson)}%` }} /></div>
            <div className="progress-meta">
              <span>{getProgress(lesson) === 100 ? 'Complete' : `${getProgress(lesson)}% complete`}</span>
              <span>{lesson.duration} min</span>
            </div>
            <button className="small-button" onClick={() => openLesson(lesson)}>
              {getProgress(lesson) ? 'Continue lesson' : 'Start lesson'}
            </button>
          </article>
        ))}
      </div>
    </section>;
  }

  function renderPractice() {
    const question = questions[questionIndex];
    return <section>
      <PageHeading
        eyebrow="Skill builder / 3 quick questions"
        title="Practice"
        description="Build confidence with everyday tech scenarios. There is no score to worry about."
      />
      <div className="practice-card">
        <div className="card-top">
          <span className="module">Question {questionIndex + 1} of {questions.length}</span>
          <span className="card-number">Safety basics</span>
        </div>
        <h2>{question.prompt}</h2>
        <div className="answer-list">
          {question.options.map((option, index) => {
            const isSelected = selectedAnswer === index;
            const answerClass = selectedAnswer === null ? '' : index === question.answer ? ' correct' : isSelected ? ' incorrect' : '';
            return <button
              className={`answer-button${answerClass}`}
              key={option}
              onClick={() => setSelectedAnswer(index)}
              aria-pressed={isSelected}
            >
              <span className="answer-letter">{String.fromCharCode(65 + index)}</span>
              <span>{option}</span>
            </button>;
          })}
        </div>
        {selectedAnswer !== null && <div className={`answer-feedback ${selectedAnswer === question.answer ? 'is-correct' : 'is-incorrect'}`} role="status">
          <strong>{selectedAnswer === question.answer ? 'That’s right.' : 'Not quite.'}</strong> {question.explanation}
        </div>}
        <div className="practice-footer">
          <span className="practice-note">Take your time. You can change your answer.</span>
          {selectedAnswer !== null && <button className="primary-button" onClick={() => {
            setQuestionIndex((current) => (current + 1) % questions.length);
            setSelectedAnswer(null);
          }}>
            {questionIndex === questions.length - 1 ? 'Start again' : 'Next question'}
          </button>}
        </div>
      </div>
      <div className="practice-tip"><Icon name="bolt" /><p><strong>Tip:</strong> Good digital habits are built one small decision at a time.</p></div>
    </section>;
  }

  function renderSettings() {
    return <section>
      <PageHeading
        eyebrow="Make it yours"
        title="Settings"
        description="A few simple preferences for your TechHelp learning space."
      />
      <form className="settings-card" onSubmit={(event) => {
        event.preventDefault();
        setPreferencesSaved(true);
      }}>
        <div className="settings-group">
          <div>
            <h2>Your profile</h2>
            <p>This name appears in your welcome message.</p>
          </div>
          <label className="field-label" htmlFor="display-name">Display name</label>
          <input
            id="display-name"
            className="text-input"
            value={displayName}
            onChange={(event) => {
              setDisplayName(event.target.value);
              setPreferencesSaved(false);
            }}
            maxLength={40}
            required
          />
        </div>
        <div className="settings-group settings-toggle-row">
          <div>
            <h2>Learning reminders</h2>
            <p>Show a gentle reminder to come back to your lessons.</p>
          </div>
          <button
            className={`toggle-button${remindersEnabled ? ' enabled' : ''}`}
            type="button"
            role="switch"
            aria-checked={remindersEnabled}
            aria-label="Learning reminders"
            onClick={() => {
              setRemindersEnabled((enabled) => !enabled);
              setPreferencesSaved(false);
            }}
          >
            <span />
          </button>
        </div>
        <div className="settings-actions">
          <button className="primary-button" type="submit">Save preferences</button>
          {preferencesSaved && <span className="saved-message" role="status">Preferences saved on this device.</span>}
        </div>
      </form>
      <p className="demo-note">MVP preview: preferences are saved for this session only.</p>
    </section>;
  }

  const pageContent = selectedLesson
    ? renderLessons()
    : activePage === 'Home'
      ? renderHome()
      : activePage === 'Lessons'
        ? renderLessons()
        : activePage === 'Practice'
          ? renderPractice()
          : renderSettings();

  return <div className="app-shell">
    <aside className="sidebar">
      <button className="brand" type="button" aria-label="Go to dashboard" onClick={() => openPage('Home')}>
        <span className="brand-mark" /><span className="brand-name">tech<span>help</span></span>
      </button>
      <div className="nav-label eyebrow">Workspace</div>
      <nav className="nav-list" aria-label="Main navigation">
        {navItems.map(([label, icon]) => <button
          className={`nav-button ${activePage === label ? 'active' : ''}`}
          key={label}
          onClick={() => openPage(label)}
          aria-current={activePage === label ? 'page' : undefined}
        >
          <Icon name={icon} /><span>{label}</span>
        </button>)}
      </nav>
      <div className="sidebar-spacer" />
      <div className="profile-area">
        {profileOpen && <div className="profile-menu" id="profile-menu">
          <div className="profile-menu-heading">
            <div className="avatar">{displayName.split(' ').map((part) => part[0]).join('').slice(0, 2).toUpperCase()}</div>
            <div><strong>{displayName}</strong><small>Explorer level</small></div>
          </div>
          <div className="profile-menu-stat">
            <span>Lessons completed</span>
            <strong>{lessons.filter((lesson) => getProgress(lesson) === 100).length} / {lessons.length}</strong>
          </div>
          <button className="profile-menu-action" onClick={() => openPage('Settings')}>Profile settings</button>
        </div>}
        <button
          className="profile"
          type="button"
          aria-expanded={profileOpen}
          aria-controls="profile-menu"
          aria-label={`Open profile menu for ${displayName}`}
          onClick={() => setProfileOpen((isOpen) => !isOpen)}
        >
          <span className="avatar">{displayName.split(' ').map((part) => part[0]).join('').slice(0, 2).toUpperCase()}</span>
          <span className="profile-copy"><strong>{displayName}</strong><small>Explorer level</small></span>
          <span className="profile-chevron" aria-hidden="true">{profileOpen ? '⌄' : '⌃'}</span>
        </button>
      </div>
    </aside>
    <main className="main-content">
      <div className="topbar">
        <div className="status"><span className="status-dot" /> System online</div>
        <div className="date">TECHHELP / MVP</div>
      </div>
      {pageContent}
    </main>
  </div>;
}

const root = document.getElementById('root');

if (root) {
  createRoot(root).render(<App />);
}
