import React, { useEffect, useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';
import { Course, CourseLocation, ProgressState, Topic } from '../types';

interface CourseNavigatorProps {
  course: Course;
  location: CourseLocation;
  progress: ProgressState;
  onSelectTopic: (levelId: string, stageId: string, topicId: string) => void;
  onBrowseLevel: (levelId: string) => void;
  onBrowseStage: (levelId: string, stageId: string) => void;
}

function getTopicProgressSummary(topic: Topic, progress: ProgressState): {
  tried: number;
  mastered: number;
  total: number;
} {
  let tried = 0;
  let mastered = 0;
  for (const lesson of topic.lessons) {
    const lp = progress.lessons[lesson.id];
    if (lp?.lastPracticedAt) tried += 1;
    if (lp?.mastered) mastered += 1;
  }
  return { tried, mastered, total: topic.lessons.length };
}

export const CourseNavigator: React.FC<CourseNavigatorProps> = ({
  course,
  location,
  progress,
  onSelectTopic,
  onBrowseLevel,
  onBrowseStage,
}) => {
  const [expandedLevels, setExpandedLevels] = useState<Record<string, boolean>>(() => ({
    [location.levelId]: true,
  }));
  const [expandedStages, setExpandedStages] = useState<Record<string, boolean>>(() => ({
    [location.stageId]: true,
  }));

  // Ensure the active location's Level and Stage stay visible when navigation changes
  useEffect(() => {
    setExpandedLevels((prev) => (prev[location.levelId] ? prev : { ...prev, [location.levelId]: true }));
    setExpandedStages((prev) => (prev[location.stageId] ? prev : { ...prev, [location.stageId]: true }));
  }, [location.levelId, location.stageId]);

  const toggleLevel = (levelId: string) => {
    setExpandedLevels((prev) => ({ ...prev, [levelId]: !prev[levelId] }));
  };

  const toggleStage = (stageId: string) => {
    setExpandedStages((prev) => ({ ...prev, [stageId]: !prev[stageId] }));
  };

  return (
    <nav className="course-nav" aria-label="Course navigation">
      <div className="course-nav-heading">Course</div>

      <div className="course-nav-levels">
        {course.levels.map((level) => {
          const isLevelActive = level.id === location.levelId;
          const isLevelExpanded = Boolean(expandedLevels[level.id]);
          const levelPanelId = `nav-level-${level.id}`;

          return (
            <div
              key={level.id}
              className={`nav-level-group${isLevelActive ? ' is-active' : ''}`}
            >
              <div className="nav-level-row">
                <button
                  type="button"
                  className={`nav-level-toggle${isLevelActive ? ' is-active' : ''}`}
                  aria-expanded={isLevelExpanded}
                  aria-controls={levelPanelId}
                  onClick={() => toggleLevel(level.id)}
                >
                  <span className="nav-chevron" aria-hidden="true">
                    {isLevelExpanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                  </span>
                  <span className="nav-cefr-badge">{level.code}</span>
                  <span className="nav-level-label">{level.label}</span>
                </button>
                <button
                  type="button"
                  className="nav-peek-btn"
                  onClick={() => onBrowseLevel(level.id)}
                  title={`Browse all stages in ${level.label}`}
                  aria-label={`Browse all stages in ${level.label}`}
                >
                  Overview
                </button>
              </div>

              {isLevelExpanded ? (
                <div id={levelPanelId} className="nav-stages-list">
                  {level.stages.map((stage) => {
                    const isStageActive =
                      isLevelActive && stage.id === location.stageId;
                    const isStageExpanded = Boolean(expandedStages[stage.id]);
                    const stagePanelId = `nav-stage-${stage.id}`;

                    return (
                      <div
                        key={stage.id}
                        className={`nav-stage-group${isStageActive ? ' is-active' : ''}`}
                      >
                        <div className="nav-stage-row">
                          <button
                            type="button"
                            className={`nav-stage-toggle${isStageActive ? ' is-active' : ''}`}
                            aria-expanded={isStageExpanded}
                            aria-controls={stagePanelId}
                            onClick={() => toggleStage(stage.id)}
                          >
                            <span className="nav-chevron" aria-hidden="true">
                              {isStageExpanded ? (
                                <ChevronDown size={15} />
                              ) : (
                                <ChevronRight size={15} />
                              )}
                            </span>
                            <span className="nav-stage-title">{stage.title}</span>
                            <span className="nav-stage-count">
                              {stage.topics.length}
                            </span>
                          </button>
                          <button
                            type="button"
                            className="nav-peek-btn"
                            onClick={() => onBrowseStage(level.id, stage.id)}
                            title={`Browse all topics in ${stage.title}`}
                            aria-label={`Browse all topics in ${stage.title}`}
                          >
                            All
                          </button>
                        </div>

                        {isStageExpanded ? (
                          <div id={stagePanelId} className="nav-topics-list">
                            {stage.topics.map((topic) => {
                              const isTopicActive =
                                isStageActive && topic.id === location.topicId;
                              const summary = getTopicProgressSummary(topic, progress);

                              return (
                                <button
                                  key={topic.id}
                                  type="button"
                                  aria-current={isTopicActive ? 'page' : undefined}
                                  onClick={() =>
                                    onSelectTopic(level.id, stage.id, topic.id)
                                  }
                                  className={`nav-topic-btn${isTopicActive ? ' is-active' : ''}`}
                                >
                                  <span
                                    className="nav-topic-badge"
                                    style={{ background: topic.accentColor }}
                                    aria-hidden="true"
                                  >
                                    {topic.number}
                                  </span>
                                  <span className="nav-topic-text">
                                    <span className="nav-topic-norsk">
                                      {topic.norskTitle}
                                    </span>
                                    <span className="nav-topic-en">
                                      {topic.title}
                                      {summary.tried > 0
                                        ? ` · ${summary.tried}/${summary.total}`
                                        : ''}
                                    </span>
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        ) : null}
                      </div>
                    );
                  })}
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </nav>
  );
};
