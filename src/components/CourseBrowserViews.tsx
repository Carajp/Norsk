import React from 'react';
import {
  Award,
  Check,
  ChevronLeft,
  ChevronRight,
  Layers,
  Mic,
  Play,
  Shuffle,
} from 'lucide-react';
import { getLessonStaleness } from '../store/progressStore';
import { Course, CourseLocation, Level, ProgressState, Stage, Topic } from '../types';
import { NordicDecor } from './NordicDecor';

export type BrowseView = 'levels' | 'level' | 'stage' | 'topic';

interface CourseBrowserViewsProps {
  course: Course;
  location: CourseLocation;
  browseView: BrowseView;
  browsingLevel: Level;
  browsingStage: Stage;
  activeTopic: Topic;
  progress: ProgressState;
  onBrowseLevels: () => void;
  onBrowseLevel: (levelId: string) => void;
  onBrowseStage: (levelId: string, stageId: string) => void;
  onSelectTopic: (levelId: string, stageId: string, topicId: string) => void;
  onStartLesson: (topicId: string, lessonId: string) => void;
  onStartTopicReview: (topicId: string) => void;
  onToggleMastered: (lessonId: string) => void;
}

function getTopicStats(topic: Topic, progress: ProgressState) {
  let tried = 0;
  let mastered = 0;
  for (const lesson of topic.lessons) {
    const lp = progress.lessons[lesson.id];
    if (lp?.lastPracticedAt) tried += 1;
    if (lp?.mastered) mastered += 1;
  }
  return { tried, mastered, total: topic.lessons.length };
}

export const CourseBrowserViews: React.FC<CourseBrowserViewsProps> = ({
  course,
  location,
  browseView,
  browsingLevel,
  browsingStage,
  activeTopic,
  progress,
  onBrowseLevels,
  onBrowseLevel,
  onBrowseStage,
  onSelectTopic,
  onStartLesson,
  onStartTopicReview,
  onToggleMastered,
}) => {
  return (
    <div className="content-stack">
      {/* Adaptive Breadcrumb & Upward Navigation Bar */}
      <nav className="hierarchy-bar" aria-label="Course path">
        {browseView === 'levels' ? (
          <div className="hierarchy-trail">
            <span className="crumb-current">{course.language}</span>
          </div>
        ) : browseView === 'level' ? (
          <div className="hierarchy-trail">
            <button
              type="button"
              className="crumb-btn crumb-btn--back"
              onClick={onBrowseLevels}
            >
              <ChevronLeft size={16} aria-hidden="true" />
              <span>{course.language}</span>
            </button>
            <ChevronRight size={14} className="crumb-sep crumb-hide-xs" aria-hidden="true" />
            <span className="crumb-current crumb-hide-xs">{browsingLevel.label}</span>
          </div>
        ) : browseView === 'stage' ? (
          <div className="hierarchy-trail">
            <button
              type="button"
              className="crumb-btn crumb-btn--muted crumb-hide-xs"
              onClick={onBrowseLevels}
            >
              <span>{course.language}</span>
            </button>
            <ChevronRight size={14} className="crumb-sep crumb-hide-xs" aria-hidden="true" />
            <button
              type="button"
              className="crumb-btn crumb-btn--back"
              onClick={() => onBrowseLevel(browsingLevel.id)}
            >
              <ChevronLeft size={16} aria-hidden="true" />
              <span>{browsingLevel.label}</span>
            </button>
            <button
              type="button"
              className="crumb-btn crumb-show-xs"
              onClick={onBrowseLevels}
            >
              <span>All Levels</span>
            </button>
            <ChevronRight size={14} className="crumb-sep crumb-hide-xs" aria-hidden="true" />
            <span className="crumb-current crumb-hide-xs">{browsingStage.title}</span>
          </div>
        ) : (
          <div className="hierarchy-trail">
            {/* Compact phone upward buttons */}
            <button
              type="button"
              className="crumb-btn crumb-btn--back crumb-show-xs"
              onClick={() => onBrowseStage(browsingLevel.id, browsingStage.id)}
            >
              <ChevronLeft size={16} aria-hidden="true" />
              <span>{browsingStage.title}</span>
            </button>
            <button
              type="button"
              className="crumb-btn crumb-show-xs"
              onClick={() => onBrowseLevel(browsingLevel.id)}
            >
              <span>{browsingLevel.label}</span>
            </button>

            {/* Tablet & desktop full trail */}
            <button
              type="button"
              className="crumb-btn crumb-btn--muted crumb-hide-xs"
              onClick={onBrowseLevels}
            >
              <span>{course.language}</span>
            </button>
            <ChevronRight
              size={14}
              className="crumb-sep crumb-hide-xs"
              aria-hidden="true"
            />
            <button
              type="button"
              className="crumb-btn crumb-hide-xs"
              onClick={() => onBrowseLevel(browsingLevel.id)}
            >
              <span>{browsingLevel.label}</span>
            </button>
            <ChevronRight
              size={14}
              className="crumb-sep crumb-hide-xs"
              aria-hidden="true"
            />
            <button
              type="button"
              className="crumb-btn crumb-btn--back crumb-hide-xs"
              onClick={() => onBrowseStage(browsingLevel.id, browsingStage.id)}
            >
              <span>{browsingStage.title}</span>
            </button>
            <ChevronRight
              size={14}
              className="crumb-sep crumb-hide-xs"
              aria-hidden="true"
            />
            <span className="crumb-current crumb-hide-xs">{activeTopic.norskTitle}</span>
          </div>
        )}
      </nav>

      {/* VIEW 1: ALL LEVELS */}
      {browseView === 'levels' ? (
        <section className="browser-section" aria-labelledby="levels-heading">
          <div className="browser-hero">
            <div>
              <div className="eyebrow">{course.norskLanguage} · CEFR Course</div>
              <h2 id="levels-heading" className="hero-title">
                {course.language}
              </h2>
              <p className="hero-subtitle">
                Choose any proficiency level to explore its stages and topics. Every level is open
                to practise in any order.
              </p>
            </div>
          </div>

          <div className="browser-grid">
            {course.levels.map((level) => {
              const isCurrent = level.id === location.levelId;
              const topicCount = level.stages.reduce((sum, s) => sum + s.topics.length, 0);
              const lessonCount = level.stages.reduce(
                (sum, s) => sum + s.topics.reduce((tSum, t) => tSum + t.lessons.length, 0),
                0
              );

              return (
                <button
                  key={level.id}
                  type="button"
                  className={`browser-card${isCurrent ? ' is-current' : ''}`}
                  onClick={() => onBrowseLevel(level.id)}
                >
                  <div className="browser-card-top">
                    <span className="cefr-pill">{level.code}</span>
                    {isCurrent ? <span className="current-pill">Current</span> : null}
                  </div>
                  <h3 className="browser-card-title">{level.label}</h3>
                  {level.subtitle ? (
                    <p className="browser-card-desc">{level.subtitle}</p>
                  ) : null}
                  <div className="browser-card-footer">
                    <span>
                      {level.stages.length} {level.stages.length === 1 ? 'stage' : 'stages'} ·{' '}
                      {topicCount} {topicCount === 1 ? 'topic' : 'topics'} · {lessonCount} lessons
                    </span>
                    <ChevronRight size={18} aria-hidden="true" />
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      ) : null}

      {/* VIEW 2: STAGES IN A LEVEL */}
      {browseView === 'level' ? (
        <section className="browser-section" aria-labelledby="level-heading">
          <div className="browser-hero">
            <div>
              <div className="eyebrow">
                {course.language} · CEFR {browsingLevel.code}
              </div>
              <h2 id="level-heading" className="hero-title">
                {browsingLevel.label}
              </h2>
              {browsingLevel.subtitle ? (
                <p className="hero-subtitle">{browsingLevel.subtitle}</p>
              ) : null}
            </div>
          </div>

          <div className="browser-grid">
            {browsingLevel.stages.map((stage) => {
              const isCurrent =
                browsingLevel.id === location.levelId && stage.id === location.stageId;
              const lessonCount = stage.topics.reduce((sum, t) => sum + t.lessons.length, 0);

              return (
                <div
                  key={stage.id}
                  className={`browser-card browser-card--stage${isCurrent ? ' is-current' : ''}`}
                >
                  <button
                    type="button"
                    className="stage-card-header-btn"
                    onClick={() => onBrowseStage(browsingLevel.id, stage.id)}
                  >
                    <div className="browser-card-top">
                      <span className="stage-pill">
                        <Layers size={14} aria-hidden="true" />
                        <span>{stage.title}</span>
                      </span>
                      {isCurrent ? <span className="current-pill">Current</span> : null}
                    </div>
                    {stage.subtitle ? (
                      <p className="browser-card-desc">{stage.subtitle}</p>
                    ) : null}
                    <div className="browser-card-meta">
                      <span>
                        {stage.topics.length} {stage.topics.length === 1 ? 'topic' : 'topics'} ·{' '}
                        {lessonCount} lessons
                      </span>
                      <span className="stage-open-link">
                        Open stage <ChevronRight size={16} aria-hidden="true" />
                      </span>
                    </div>
                  </button>

                  <div className="stage-topic-chips" role="list" aria-label={`${stage.title} topics`}>
                    {stage.topics.map((topic) => {
                      const isTopicCurrent =
                        isCurrent && topic.id === location.topicId;
                      return (
                        <button
                          key={topic.id}
                          type="button"
                          role="listitem"
                          className={`stage-topic-chip${isTopicCurrent ? ' is-current' : ''}`}
                          onClick={() =>
                            onSelectTopic(browsingLevel.id, stage.id, topic.id)
                          }
                        >
                          <span
                            className="chip-dot"
                            style={{ background: topic.accentColor }}
                            aria-hidden="true"
                          />
                          <span>{topic.norskTitle}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      ) : null}

      {/* VIEW 3: TOPICS IN A STAGE */}
      {browseView === 'stage' ? (
        <section className="browser-section" aria-labelledby="stage-heading">
          <div className="browser-hero">
            <div>
              <div className="eyebrow">
                {browsingLevel.label} · {browsingStage.title}
              </div>
              <h2 id="stage-heading" className="hero-title">
                {browsingStage.title}
                {browsingStage.subtitle ? ` — ${browsingStage.subtitle}` : ''}
              </h2>
              <p className="hero-subtitle">
                Pick any topic below to view its lessons. You can practise topics in any order.
              </p>
            </div>
          </div>

          <div className="browser-grid">
            {browsingStage.topics.map((topic) => {
              const isCurrent =
                browsingLevel.id === location.levelId &&
                browsingStage.id === location.stageId &&
                topic.id === location.topicId;
              const stats = getTopicStats(topic, progress);

              return (
                <button
                  key={topic.id}
                  type="button"
                  className={`browser-card browser-card--topic${isCurrent ? ' is-current' : ''}`}
                  onClick={() =>
                    onSelectTopic(browsingLevel.id, browsingStage.id, topic.id)
                  }
                >
                  <div className="browser-card-top">
                    <span
                      className="topic-number-pill"
                      style={{ background: topic.accentColor }}
                    >
                      Topic {topic.number}
                    </span>
                    {isCurrent ? <span className="current-pill">Current</span> : null}
                  </div>
                  <h3 className="browser-card-title">{topic.norskTitle}</h3>
                  <div className="browser-card-en">{topic.title}</div>
                  <p className="browser-card-desc">{topic.description}</p>
                  <div className="browser-card-footer">
                    <span>
                      {stats.tried}/{stats.total} lessons tried
                      {stats.mastered > 0 ? ` · ${stats.mastered} nailed` : ''}
                    </span>
                    <ChevronRight size={18} aria-hidden="true" />
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      ) : null}

      {/* VIEW 4: TOPIC & ITS LESSONS (Primary Learning View) */}
      {browseView === 'topic' ? (
        <section className="topic-section" aria-labelledby="active-topic-heading">
          <div
            className="topic-hero"
            style={{
              background: `linear-gradient(135deg, #FFFFFF 0%, ${activeTopic.accentColor}16 100%)`,
            }}
          >
            <div className="topic-hero-copy">
              <div
                className="eyebrow"
                style={{ color: activeTopic.accentColor }}
              >
                {browsingLevel.label} · {browsingStage.title} · Topic {activeTopic.number}
              </div>
              <h2 id="active-topic-heading" className="hero-title">
                {activeTopic.norskTitle}
              </h2>
              <div className="topic-hero-en">{activeTopic.title}</div>
              <p className="hero-subtitle">{activeTopic.description}</p>
            </div>

            <div className="topic-hero-actions">
              <NordicDecor accentColor={activeTopic.accentColor} />
              <button
                type="button"
                className="btn-topic-review"
                onClick={() => onStartTopicReview(activeTopic.id)}
                style={{ background: activeTopic.accentColor }}
              >
                <Shuffle size={18} aria-hidden="true" />
                <span>Review Topic (10)</span>
              </button>
            </div>
          </div>

          <div className="lessons-grid-container">
            <div className="lessons-grid">
              {activeTopic.lessons.map((lesson) => {
                const lp = progress.lessons[lesson.id];
                const staleness = getLessonStaleness(lp);
                const isMastered = lp?.mastered ?? false;

                if (lesson.kind === 'conversation') {
                  const totalLessons = activeTopic.lessons.length;
                  const canPairTall = totalLessons >= 3 && totalLessons % 2 === 1;
                  const convRowStart = Math.floor((totalLessons - 1) / 2);
                  const levelCode = progress.proficiency?.cefrEstimate ?? 'B1';

                  return (
                    <article
                      key={lesson.id}
                      className={`lesson-card lesson-card--conversation${
                        canPairTall ? ' is-paired-tall' : ' is-wide-feature'
                      }`}
                      style={
                        canPairTall
                          ? ({ '--conv-row-start': convRowStart } as React.CSSProperties)
                          : undefined
                      }
                    >
                      <div className="lesson-card-head">
                        <div className="lesson-card-titles">
                          <div className="lesson-eyebrow lesson-eyebrow--conv">
                            Lesson {lesson.number} · Open Spoken Chat
                          </div>
                          <h3 className="lesson-title">{lesson.title}</h3>
                          <p className="lesson-subtitle">{lesson.subtitle}</p>
                        </div>

                        <div
                          className="lesson-score-pill lesson-score-pill--conv"
                          aria-label="Current Tutor level"
                          title="Professor Lunde adapts gradually to your Norwegian level"
                        >
                          {levelCode}
                        </div>
                      </div>

                      <div className="lesson-conv-showcase">
                        <img
                          src="./puffins/puffin-professor.png"
                          alt="Professor Lunde, your Norwegian conversation partner"
                          className="lesson-card-professor-img"
                          draggable={false}
                        />
                      </div>

                      <div className="lesson-card-foot">
                        <span className={`staleness-pill staleness-pill--${staleness.status}`}>
                          {lp?.attempts
                            ? `${staleness.label} · ${lp.attempts}×`
                            : 'Open conversation'}
                        </span>

                        <div className="lesson-card-buttons">
                          <button
                            type="button"
                            onClick={() => onStartLesson(activeTopic.id, lesson.id)}
                            className="btn-practise btn-practise--conv"
                          >
                            <Mic size={16} aria-hidden="true" />
                            <span>Start Chat</span>
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                }

                const eyebrowMeta =
                  lesson.kind === 'story'
                    ? `Story · Pool of ${lesson.questions.length}`
                    : lesson.kind === 'pronunciation'
                      ? `Speaking · Pool of ${lesson.questions.length}`
                      : `Pool of ${lesson.questions.length}`;

                return (
                  <article key={lesson.id} className="lesson-card">
                    <div className="lesson-card-head">
                      <div className="lesson-card-titles">
                        <div className="lesson-eyebrow">
                          Lesson {lesson.number} · {eyebrowMeta}
                        </div>
                        <h3 className="lesson-title">{lesson.title}</h3>
                        <p className="lesson-subtitle">{lesson.subtitle}</p>
                      </div>

                      <div className="lesson-score-pill" aria-label="Last score">
                        {lp?.lastScore !== null && lp?.lastScore !== undefined
                          ? `${lp.lastScore} / ${lp.lastTotal}`
                          : `— / ${lesson.questionCount ?? 10}`}
                      </div>
                    </div>

                    <div className="lesson-card-foot">
                      <span className={`staleness-pill staleness-pill--${staleness.status}`}>
                        {staleness.label}
                      </span>

                      <div className="lesson-card-buttons">
                        <button
                          type="button"
                          onClick={() => onToggleMastered(lesson.id)}
                          title="Mark as nailed so the app stops nudging you to repeat it"
                          className={`btn-nail${isMastered ? ' is-mastered' : ''}`}
                        >
                          {isMastered ? (
                            <Check size={16} aria-hidden="true" />
                          ) : (
                            <Award size={16} aria-hidden="true" />
                          )}
                          <span>{isMastered ? 'Nailed it' : 'Nail it'}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => onStartLesson(activeTopic.id, lesson.id)}
                          className="btn-practise"
                        >
                          <Play size={15} fill="currentColor" aria-hidden="true" />
                          <span>Practise</span>
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      ) : null}
    </div>
  );
};
