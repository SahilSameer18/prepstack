import { useRef, useState } from "react";
import { Link, useLocation, useSearchParams } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "@phosphor-icons/react";
import QuestionPractice from "./behavioral/QuestionPractice";
import StoryBank from "./behavioral/StoryBank";
import ProjectDefense from "./behavioral/ProjectDefense";
import AnswerGuide from "./behavioral/AnswerGuide";
import { newStory, readView, views } from "./behavioral/behavioralModel";
import styles from "./behavioral/Behavioral.module.css";

export default function Behavioral() {
  const [params, setParams] = useSearchParams();
  const { hash } = useLocation();
  const calm = useReducedMotion();
  const view =
    hash === "#star-heading" && !params.has("view")
      ? "guide"
      : readView(params.get("view"));
  const selectedId = Number(params.get("question")) || 1;
  const nextStoryId = useRef(2);
  // The owner chose page-memory only. Never write drafts to storage, URLs or APIs.
  const [stories, setStories] = useState(() => [newStory(1)]);
  const [storyId, setStoryId] = useState(1);
  const [questionDrafts, setQuestionDrafts] = useState({});
  const [projectDrafts, setProjectDrafts] = useState({});

  function openView(nextView) {
    const next = new URLSearchParams();
    next.set("view", nextView);
    // Carry only the public question ID between views, never the private draft.
    if (params.has("question"))
      next.set("question", String(selectedId));
    if (params.has("area")) next.set("area", params.get("area"));
    setParams(next);
  }

  function selectQuestion(id) {
    setParams(
      new URLSearchParams({ view: "questions", question: String(id) }),
      { replace: true },
    );
  }

  function addStory() {
    if (stories.length >= 10) return;
    const id = nextStoryId.current++;
    setStories((current) => [...current, newStory(id)]);
    setStoryId(id);
  }

  function updateStory(id, change) {
    setStories((current) =>
      current.map((story) =>
        story.id === id ? { ...story, ...change } : story,
      ),
    );
  }

  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <div>
          <p className={styles.chapter}>Career / Behavioral & HR</p>
          <h1>Make your experience clear.</h1>
          <p>
            Practise explaining your work, decisions and learning. For students
            and developers with 0–4 years of experience.
          </p>
        </div>
        <Link to="/analyzer" className={styles.related}>
          Questions for a specific role <ArrowUpRight aria-hidden="true" />
        </Link>
      </header>
      <nav className={styles.viewNav} aria-label="Behavioral practice sections">
        {views.map(([id, label]) => (
          <button
            type="button"
            key={id}
            aria-current={view === id ? "page" : undefined}
            onClick={() => openView(id)}
          >
            {label}
          </button>
        ))}
      </nav>
      <p className={styles.privacy}>
        Private practice space · Drafts are not saved. Copy before refreshing or
        leaving this page.
      </p>
      <motion.div
        key={view}
        initial={calm ? false : { opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22 }}
      >
        {view === "questions" && (
          <QuestionPractice
            selectedId={selectedId}
            onSelect={selectQuestion}
            drafts={questionDrafts}
            onDraft={(id, value) =>
              setQuestionDrafts((current) => ({ ...current, [id]: value }))
            }
            onOpenStories={() => openView("stories")}
          />
        )}
        {view === "stories" && (
          <StoryBank
            stories={stories}
            selectedId={storyId}
            onSelect={setStoryId}
            onAdd={addStory}
            onUpdate={updateStory}
            onClear={(id) => updateStory(id, newStory(id))}
          />
        )}
        {view === "projects" && (
          <ProjectDefense
            selectedArea={params.get('area')}
            onAreaChange={(area) => {
              const next = new URLSearchParams(params);
              next.set('view', 'projects');
              next.set('area', area);
              setParams(next, { replace: true });
            }}
            drafts={projectDrafts}
            onDraft={(id, value) =>
              setProjectDrafts((current) => ({ ...current, [id]: value }))
            }
          />
        )}
        {view === "guide" && <AnswerGuide />}
      </motion.div>
    </div>
  );
}
