import {
  ArrowsLeftRight, BookOpen, Camera, Cards, ChatCircleText, Headphones, Image,
  ListNumbers, Microphone, Notepad, Pen, PencilLine, SortAscending,
} from '@phosphor-icons/react'
import type { Icon } from '@phosphor-icons/react'
import type { PresenterMessageKey } from './presenterI18n'

// The four skills a language teacher already thinks in, rather than the three
// buckets this panel used to have — where 聽 held a single button and 閱讀與詞彙
// held 截圖派題, a door to eight question types that mostly are not reading or
// vocabulary at all.
export type SkillTab = 'listen' | 'speak' | 'read' | 'write'
export const SKILL_TABS: SkillTab[] = ['listen', 'speak', 'read', 'write']

// ACTFL 5C 的 Communication 三種溝通模式，和聽說讀寫並存標示：
// 理解詮釋 Interpretive、人際溝通 Interpersonal、表達演示 Presentational。
// 第一個是主要模式，其餘是次要模式。
export type CommunicationMode = 'interpretive' | 'interpersonal' | 'presentational'
export const COMMUNICATION_MODES: CommunicationMode[] = ['interpretive', 'interpersonal', 'presentational']
export const COMMUNICATION_MODE_LABELS: Record<CommunicationMode, { zh: string; en: string }> = {
  interpretive: { zh: '理解詮釋', en: 'Interpretive' },
  interpersonal: { zh: '人際溝通', en: 'Interpersonal' },
  presentational: { zh: '表達演示', en: 'Presentational' },
}

export type ActivityId =
  | 'listeningStudio' | 'flashcards' | 'pronunciation' | 'oralResponse'
  | 'pictureTalk' | 'photoTask' | 'ordering' | 'matching' | 'reading'
  | 'storyOrdering' | 'sentenceWall' | 'writingCoach' | 'drawing'

// An activity appears under a skill only when a teacher who came looking for
// that skill would be glad to land on it. Most practise more than one — the
// names say so themselves: 聽說播音室, 看圖說寫, 排序寫作題 — so listing each in
// one tab only is what made the old grouping feel arbitrary. Listing everything
// everywhere is the opposite failure: the tabs stop filtering and become the
// same list printed four times. Hence at most two, and 'core' sorts before
// 'also' so the tab opens on what it is actually for.
export type Activity = {
  id: ActivityId
  label: PresenterMessageKey
  Icon: Icon
  skills: Partial<Record<SkillTab, 'core' | 'also'>>
  modes: CommunicationMode[]
}

export const ACTIVITIES: Activity[] = [
  // First under 讀, because a passage written for the class's own level is the
  // thing a reading lesson is; also under 聽, because the same passage read
  // aloud is a listening lesson without being a second activity.
  { id: 'reading', label: 'readingActivity', Icon: BookOpen, skills: { read: 'core', listen: 'also' }, modes: ['interpretive']  },
  { id: 'listeningStudio', label: 'listeningStudio', Icon: Headphones, skills: { listen: 'core', speak: 'also' }, modes: ['interpretive', 'interpersonal']  },
  { id: 'flashcards', label: 'flashcards', Icon: Cards, skills: { listen: 'core', read: 'also' }, modes: ['interpretive']  },
  { id: 'pronunciation', label: 'typePronunciation', Icon: Microphone, skills: { speak: 'core', listen: 'also' }, modes: ['presentational']  },
  { id: 'oralResponse', label: 'typeOralResponse', Icon: ChatCircleText, skills: { speak: 'core' }, modes: ['interpersonal', 'presentational']  },
  { id: 'pictureTalk', label: 'pictureTalk', Icon: Image, skills: { speak: 'core', write: 'also' }, modes: ['presentational', 'interpersonal']  },
  { id: 'photoTask', label: 'photoTask', Icon: Camera, skills: { write: 'core', speak: 'also' }, modes: ['presentational']  },
  { id: 'ordering', label: 'typeOrdering', Icon: ListNumbers, skills: { read: 'core' }, modes: ['interpretive']  },
  { id: 'matching', label: 'typeMatching', Icon: ArrowsLeftRight, skills: { read: 'core' }, modes: ['interpretive']  },
  { id: 'storyOrdering', label: 'storyOrdering', Icon: SortAscending, skills: { write: 'core', read: 'also' }, modes: ['presentational', 'interpretive']  },
  { id: 'sentenceWall', label: 'sentenceWall', Icon: Notepad, skills: { write: 'core' }, modes: ['interpersonal', 'presentational']  },
  { id: 'writingCoach', label: 'writingCoach', Icon: PencilLine, skills: { write: 'core' }, modes: ['presentational']  },
  { id: 'drawing', label: 'typeDrawing', Icon: Pen, skills: { write: 'core', read: 'also' }, modes: ['presentational']  },
]

// An edition may narrow and reorder a tab; most do not, and then the shared
// table's own order stands — core before also, so a tab opens on what it is
// actually for.
export function activitiesFor(tab: SkillTab, order?: ActivityId[]) {
  const inTab = ACTIVITIES.filter((activity) => activity.skills[tab])
  if (order) {
    return order
      .map((id) => inTab.find((activity) => activity.id === id))
      .filter((activity): activity is Activity => Boolean(activity))
  }
  return inTab.sort((a, b) => (a.skills[tab] === b.skills[tab] ? 0 : a.skills[tab] === 'core' ? -1 : 1))
}
