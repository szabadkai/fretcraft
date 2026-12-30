import { Song } from '../types';
import { CHORDS } from './chords';

/**
 * 13 curated songs tailored for a Classic Rock / Blues / Funk player with a
 * Stratocaster and a Nylon-String Acoustic — stepping from zero-barre quick wins
 * all the way to Hendrix & Dire Straits milestones.
 * Every YouTube video ID has been verified live via YouTube oEmbed.
 */
export const CURATED_SONGS: Song[] = [
  // ======================== TIER 1: INSTANT WINS ========================
  {
    id: 'wish-you-were-here',
    title: 'Wish You Were Here',
    artist: 'Pink Floyd',
    year: 1975,
    guitar: 'nylon',
    alsoWorksOn: 'strat',
    tier: 1,
    tierLabel: 'Tier 1 · Instant Win',
    genre: 'Classic Rock',
    key: 'G',
    bpm: 60,
    barreLevel: 'none',
    barreSummary: 'Zero barre chords — ring & pinky stay glued to fret 3.',
    whyThisSong:
      'The ultimate confidence builder. In one 5-minute session you get an iconic intro riff AND a complete 4-chord verse you can actually play from start to finish.',
    fiveMinDrill:
      'Keep fingers 3 & 4 glued to B-3 and e-3. Loop the 2-bar pickup riff into Em7 and G at 52 BPM until the transition never pauses.',
    rig: {
      toneNotes: 'Warm nylon resonance shines here. On your Strat, try Neck pickup clean with a touch of spring reverb.',
      rightHandGuide: 'Relaxed thumb + index strumming or soft medium pick; let open G and B strings ring between melody notes.',
      tuning: 'Standard (E A D G B E)',
    },
    videos: [
      {
        id: 'wywh-justin',
        label: 'JustinGuitar Full Lesson',
        instructor: 'JustinGuitar',
        videoId: 'yDY6y8llnA0',
        focus: 'Step-by-step intro riff, strumming & full song form',
      },
      {
        id: 'wywh-marty',
        label: 'Marty Music Tutorial',
        instructor: 'Marty Music',
        videoId: 'IzxMeQgtyYE',
        focus: 'Quick breakdown of intro riff + lead solo',
      },
      {
        id: 'wywh-5levels',
        label: '5 Levels of Wish You Were Here',
        instructor: 'JustinGuitar',
        videoId: 'sG_K8sGflBY',
        focus: 'Upgrade from beginner version to studio polish',
      },
    ],
    chords: [CHORDS.Em7, CHORDS.G, CHORDS.A7sus4, CHORDS.C, CHORDS.D, CHORDS.Am],
    passages: [
      {
        id: 'wywh-intro',
        title: 'Intro Riff (Em7 ↔ G ↔ A7sus4)',
        sectionId: 'intro-riff',
        bpm: 60,
        timeSignature: [4, 4],
        keySignature: 'G',
        feel: 'straight',
        rightHandCue: 'Pick bass walk cleanly -> loose D-D-U strum on anchored Em7 & G',
        coachingTip: 'Never lift your ring (B-3) and pinky (e-3) fingers during bars 1–4 — they are your anchor.',
        bars: [
          {
            chord: 'Em7',
            annotation: 'anchor 3 & 4 on fret 3',
            events: [
              { duration: 0.5, notes: [{ str: 6, fret: 3, finger: '2', rh: 'D' }], cue: '1' },
              { duration: 0.5, notes: [{ str: 5, fret: 0, rh: 'D' }], cue: '&' },
              { duration: 0.5, notes: [{ str: 5, fret: 2, tech: 'h', finger: '1' }], cue: '2' },
              { duration: 0.5, notes: [{ str: 4, fret: 0, rh: 'D' }], cue: '&' },
              {
                duration: 1,
                notes: [
                  { str: 4, fret: 2, finger: '2', rh: 'D' },
                  { str: 3, fret: 0 },
                  { str: 2, fret: 3, finger: '3' },
                  { str: 1, fret: 3, finger: '4' },
                ],
                cue: '3',
              },
              {
                duration: 0.5,
                notes: [
                  { str: 3, fret: 0, rh: 'D' },
                  { str: 2, fret: 3, finger: '3' },
                  { str: 1, fret: 3, finger: '4' },
                ],
                cue: '4',
              },
              {
                duration: 0.5,
                notes: [
                  { str: 2, fret: 3, finger: '3', rh: 'U' },
                  { str: 1, fret: 3, finger: '4' },
                ],
                cue: '&',
              },
            ],
          },
          {
            chord: 'G',
            annotation: 'walk back to G',
            events: [
              { duration: 0.5, notes: [{ str: 5, fret: 2, finger: '1', rh: 'D' }], cue: '1' },
              { duration: 0.5, notes: [{ str: 4, fret: 0, rh: 'D' }], cue: '&' },
              { duration: 0.5, notes: [{ str: 5, fret: 2, finger: '1', rh: 'D' }], cue: '2' },
              { duration: 0.5, notes: [{ str: 5, fret: 0, tech: 'p' }], cue: '&' },
              {
                duration: 1,
                notes: [
                  { str: 6, fret: 3, finger: '2', rh: 'D' },
                  { str: 5, fret: 2, finger: '1' },
                  { str: 3, fret: 0 },
                  { str: 2, fret: 3, finger: '3' },
                ],
                cue: '3',
              },
              {
                duration: 1,
                notes: [
                  { str: 4, fret: 0, rh: 'D' },
                  { str: 3, fret: 0 },
                  { str: 2, fret: 3, finger: '3' },
                  { str: 1, fret: 3, finger: '4' },
                ],
                cue: '4',
              },
            ],
          },
          {
            chord: 'Em7',
            annotation: 'repeat walk into Em7',
            events: [
              { duration: 0.5, notes: [{ str: 6, fret: 3, finger: '2', rh: 'D' }], cue: '1' },
              { duration: 0.5, notes: [{ str: 5, fret: 0, rh: 'D' }], cue: '&' },
              { duration: 0.5, notes: [{ str: 5, fret: 2, tech: 'h', finger: '1' }], cue: '2' },
              { duration: 0.5, notes: [{ str: 4, fret: 0, rh: 'D' }], cue: '&' },
              {
                duration: 1,
                notes: [
                  { str: 4, fret: 2, finger: '2', rh: 'D' },
                  { str: 3, fret: 0 },
                  { str: 2, fret: 3, finger: '3' },
                  { str: 1, fret: 3, finger: '4' },
                ],
                cue: '3',
              },
              { duration: 0.5, notes: [{ str: 4, fret: 2, finger: '2', rh: 'D' }], cue: '4' },
              { duration: 0.5, notes: [{ str: 4, fret: 0, tech: 'p' }], cue: '&' },
            ],
          },
          {
            chord: 'A7sus4',
            annotation: 'resolve to open A bass',
            events: [
              { duration: 0.5, notes: [{ str: 5, fret: 2, finger: '1', rh: 'D' }], cue: '1' },
              { duration: 0.5, notes: [{ str: 5, fret: 0, tech: 'p' }], cue: '&' },
              {
                duration: 1,
                notes: [
                  { str: 5, fret: 0, rh: 'D' },
                  { str: 4, fret: 2, finger: '1' },
                  { str: 3, fret: 0 },
                  { str: 2, fret: 3, finger: '3' },
                  { str: 1, fret: 3, finger: '4' },
                ],
                cue: '2',
              },
              {
                duration: 1,
                notes: [
                  { str: 4, fret: 2, finger: '1', rh: 'D' },
                  { str: 3, fret: 0 },
                  { str: 2, fret: 3, finger: '3' },
                ],
                cue: '3',
              },
              {
                duration: 1,
                notes: [
                  { str: 3, fret: 0, rh: 'U' },
                  { str: 2, fret: 3, finger: '3' },
                  { str: 1, fret: 3, finger: '4' },
                ],
                cue: '4',
              },
            ],
          },
        ],
      },
      {
        id: 'wywh-solo',
        title: 'Acoustic Intro Solo (G Major Pentatonic)',
        sectionId: 'intro-solo',
        bpm: 60,
        timeSignature: [4, 4],
        keySignature: 'G',
        feel: 'straight',
        rightHandCue: 'Expressive slides — let each target note sing warmly on the nylon',
        coachingTip: 'Use your middle finger on the G-string slide (2 -> 4) so your index lands naturally on B-3.',
        bars: [
          {
            chord: 'Em7',
            annotation: 'slide 2/4 smoothly',
            events: [
              { duration: 0.5, notes: [{ str: 3, fret: 2, finger: '2' }], cue: '1' },
              { duration: 0.5, notes: [{ str: 3, fret: 4, tech: '/', finger: '2' }], cue: '&' },
              { duration: 1, notes: [{ str: 2, fret: 3, finger: '1' }], cue: '2' },
              { duration: 1, notes: [{ str: 2, fret: 5, tech: '/', finger: '3' }], cue: '3' },
              { duration: 1, notes: [{ str: 2, fret: 3, finger: '1' }], cue: '4' },
            ],
          },
          {
            chord: 'G',
            annotation: 'resolve home to G',
            events: [
              { duration: 0.5, notes: [{ str: 3, fret: 4, finger: '2' }], cue: '1' },
              { duration: 0.5, notes: [{ str: 3, fret: 2, tech: '\\', finger: '2' }], cue: '&' },
              { duration: 1, notes: [{ str: 3, fret: 0 }], cue: '2' },
              { duration: 1, notes: [{ str: 4, fret: 2, finger: '2' }], cue: '3' },
              { duration: 1, notes: [{ str: 3, fret: 0, tech: '~' }], cue: '4' },
            ],
          },
        ],
      },
    ],
    roadmap: [
      { label: 'Intro (x2)', bars: ['Em7', 'G', 'Em7', 'G', 'Em7', 'A7sus4', 'Em7', 'A7sus4', 'G'], pattern: 'Bass riff + D D U U D U', tip: 'Keep fingers 3 & 4 planted across the entire intro.' },
      { label: 'Verse ("So, so you think...")', bars: ['C', 'D', 'Am', 'G', 'D', 'C', 'Am', 'G'], pattern: 'D - D U - U D U (1 bar per chord)', tip: 'On the second line, C and D swap order (D -> C -> Am -> G) — don\'t let autopilot catch you!' },
      { label: 'Interlude & Outro', bars: ['Em7', 'G', 'Em7', 'A7sus4', 'G'], pattern: 'Return to intro riff & fade on G', tip: 'You now have the ENTIRE song from bar 1 to the end!' },
    ],
    sections: [
      { id: 'intro-riff', name: 'Intro Riff (Em7 ↔ G)', goal: 'Clean bass walk without lifting anchor fingers 3 & 4', targetBpm: 60, videoStartSec: 45, videoEndSec: 210, passageId: 'wywh-intro' },
      { id: 'intro-solo', name: 'Acoustic Lead Motif', goal: 'Smooth G-string slides & sweet vibrato', targetBpm: 60, videoStartSec: 220, videoEndSec: 360, passageId: 'wywh-solo' },
      { id: 'verse-chords', name: 'Verse (C - D - Am - G)', goal: 'Unbroken strumming hand through both halves of verse', targetBpm: 60, videoStartSec: 370, videoEndSec: 520 },
      { id: 'full-run', name: 'Full Song Run-Through', goal: 'Play Intro -> Verse 1 -> Interlude -> Verse 2 -> Outro non-stop', targetBpm: 60, videoStartSec: 530 },
    ],
  },

  {
    id: 'wonderful-tonight',
    title: 'Wonderful Tonight',
    artist: 'Eric Clapton',
    year: 1977,
    guitar: 'strat',
    alsoWorksOn: 'nylon',
    tier: 1,
    tierLabel: 'Tier 1 · Instant Win',
    genre: 'Classic Rock Ballad',
    key: 'G',
    bpm: 95,
    barreLevel: 'none',
    barreSummary: 'Zero barre chords — introduces the iconic Strat thumb-over D/F#.',
    whyThisSong:
      'Pure Stratocaster DNA. Four easy open chords plus the single most recognizable slow-bend melody in rock history.',
    fiveMinDrill:
      'Practice the 4-bar lead melody on frets 12–15 using fingers 1 (fret 12) and 3 (fret 15, backed by finger 2 for bends). Focus on hitting the bent pitch cleanly!',
    rig: {
      pickupPosition: 5,
      pickupLabel: 'Pos 5 — Neck Pickup',
      toneNotes: 'Clean amp, Strat Tone knob at 7–8, gentle chorus + lush hall/spring reverb. Warm bell-like sustain.',
      rightHandGuide: 'Soft pick attack with wrist vibrato on sustained notes; loose slow arpeggios during the verse.',
      tuning: 'Standard (E A D G B E)',
    },
    videos: [
      {
        id: 'wt-justin',
        label: 'JustinGuitar Easy Lesson',
        instructor: 'JustinGuitar',
        videoId: 'd4_8TJaGBHo',
        focus: 'Lead riff, bends, and full chord progression',
      },
      {
        id: 'wt-marty',
        label: 'Marty Schwartz Tutorial',
        instructor: 'GuitarJamz / Marty',
        videoId: '42suTwj2wjc',
        focus: 'Classic Strat tone, bends & verse strumming',
      },
    ],
    chords: [CHORDS.G, CHORDS['D/F#'], CHORDS.C, CHORDS.D, CHORDS.Em],
    passages: [
      {
        id: 'wt-lead',
        title: 'Signature Strat Intro Melody (12th Position)',
        sectionId: 'strat-melody',
        bpm: 95,
        timeSignature: [4, 4],
        keySignature: 'G',
        feel: 'straight',
        rightHandCue: 'Back up every B-15 bend with fingers 1 + 2 behind finger 3 for rock-solid pitch',
        coachingTip: 'Listen to B-17 (E5) first so your ear knows the exact pitch the B-15 whole-step bend should hit.',
        bars: [
          {
            chord: 'G',
            annotation: 'whole-step bend at B-15',
            events: [
              { duration: 1, notes: [], cue: '1' },
              { duration: 0.5, notes: [{ str: 2, fret: 15, finger: '3', rh: 'D' }], cue: '2' },
              { duration: 0.5, notes: [{ str: 2, fret: 15, tech: 'b', finger: '3', rh: 'D' }], cue: '&' },
              { duration: 0.5, notes: [{ str: 2, fret: 15, finger: '3', rh: 'U' }], cue: '3' },
              { duration: 1.5, notes: [{ str: 2, fret: 12, tech: '~', finger: '1', rh: 'D' }], cue: '&-4' },
            ],
          },
          {
            chord: 'D/F#',
            annotation: 'resolve to A on G-14',
            events: [
              { duration: 1, notes: [], cue: '1' },
              { duration: 0.5, notes: [{ str: 2, fret: 15, finger: '3', rh: 'D' }], cue: '2' },
              { duration: 0.5, notes: [{ str: 2, fret: 15, tech: 'b', finger: '3', rh: 'D' }], cue: '&' },
              { duration: 0.5, notes: [{ str: 2, fret: 15, finger: '3', rh: 'U' }], cue: '3' },
              { duration: 1.5, notes: [{ str: 3, fret: 14, tech: '~', finger: '2', rh: 'D' }], cue: '&-4' },
            ],
          },
          {
            chord: 'C',
            annotation: 'walk down C -> B',
            events: [
              { duration: 0.5, notes: [{ str: 2, fret: 15, finger: '3', rh: 'D' }], cue: '1' },
              { duration: 0.5, notes: [{ str: 2, fret: 15, tech: 'b', finger: '3' }], cue: '&' },
              { duration: 1, notes: [{ str: 2, fret: 15, finger: '3' }], cue: '2' },
              { duration: 1, notes: [{ str: 2, fret: 13, finger: '2' }], cue: '3' },
              { duration: 1, notes: [{ str: 2, fret: 12, finger: '1' }], cue: '4' },
            ],
          },
          {
            chord: 'D',
            annotation: 'warm Clapton vibrato',
            events: [
              { duration: 1, notes: [{ str: 3, fret: 14, finger: '3', rh: 'D' }], cue: '1' },
              { duration: 1, notes: [{ str: 3, fret: 12, finger: '1', rh: 'D' }], cue: '2' },
              { duration: 2, notes: [{ str: 3, fret: 14, tech: '~', finger: '3', rh: 'D' }], cue: '3-4' },
            ],
          },
        ],
      },
      {
        id: 'wt-rhythm',
        title: 'Clean Verse Arpeggio (G → D/F# → C → D)',
        sectionId: 'verse-groove',
        bpm: 95,
        timeSignature: [4, 4],
        keySignature: 'G',
        feel: 'straight',
        rightHandCue: 'Bass note on beat 1, then roll gently across D-G-B strings',
        coachingTip: 'Wrapping your Strat thumb onto E-2 for D/F# creates a seamless descending bassline (G -> F# -> C -> D).',
        bars: [
          {
            chord: 'G',
            events: [
              { duration: 1, notes: [{ str: 6, fret: 3, finger: '2', rh: 'D' }], cue: '1' },
              { duration: 0.5, notes: [{ str: 4, fret: 0, rh: 'D' }], cue: '2' },
              { duration: 0.5, notes: [{ str: 3, fret: 0, rh: 'U' }], cue: '&' },
              { duration: 1, notes: [{ str: 2, fret: 3, finger: '3', rh: 'D' }], cue: '3' },
              { duration: 1, notes: [{ str: 3, fret: 0, rh: 'U' }], cue: '4' },
            ],
          },
          {
            chord: 'D/F#',
            annotation: 'thumb on E-2',
            events: [
              { duration: 1, notes: [{ str: 6, fret: 2, finger: 'T', rh: 'D' }], cue: '1' },
              { duration: 0.5, notes: [{ str: 4, fret: 0, rh: 'D' }], cue: '2' },
              { duration: 0.5, notes: [{ str: 3, fret: 2, finger: '1', rh: 'U' }], cue: '&' },
              { duration: 1, notes: [{ str: 2, fret: 3, finger: '3', rh: 'D' }], cue: '3' },
              { duration: 1, notes: [{ str: 3, fret: 2, finger: '1', rh: 'U' }], cue: '4' },
            ],
          },
          {
            chord: 'C',
            events: [
              { duration: 1, notes: [{ str: 5, fret: 3, finger: '3', rh: 'D' }], cue: '1' },
              { duration: 0.5, notes: [{ str: 4, fret: 2, finger: '2', rh: 'D' }], cue: '2' },
              { duration: 0.5, notes: [{ str: 3, fret: 0, rh: 'U' }], cue: '&' },
              { duration: 1, notes: [{ str: 2, fret: 1, finger: '1', rh: 'D' }], cue: '3' },
              { duration: 1, notes: [{ str: 3, fret: 0, rh: 'U' }], cue: '4' },
            ],
          },
          {
            chord: 'D',
            events: [
              { duration: 1, notes: [{ str: 4, fret: 0, rh: 'D' }], cue: '1' },
              { duration: 0.5, notes: [{ str: 3, fret: 2, finger: '1', rh: 'D' }], cue: '2' },
              { duration: 0.5, notes: [{ str: 2, fret: 3, finger: '3', rh: 'U' }], cue: '&' },
              { duration: 1, notes: [{ str: 1, fret: 2, finger: '2', rh: 'D' }], cue: '3' },
              { duration: 1, notes: [{ str: 2, fret: 3, finger: '3', rh: 'U' }], cue: '4' },
            ],
          },
        ],
      },
    ],
    roadmap: [
      { label: 'Intro (x2)', bars: ['G', 'D/F#', 'C', 'D'], pattern: 'Signature 12th-fret Strat melody over 4-bar cycle', tip: 'Try looping the backing progression or humming the chords while playing the lead.' },
      { label: 'Verse ("It\'s late in the evening...")', bars: ['G', 'D/F#', 'C', 'D', 'G', 'D/F#', 'C', 'D'], pattern: 'Gentle clean arpeggio or D - D U - U D U', tip: 'Keep volume soft in the verse so the chorus lifts naturally.' },
      { label: 'Chorus ("And then she asks me...")', bars: ['C', 'D', 'G', 'D/F#', 'Em', 'C', 'D', 'G'], pattern: 'Warm open strums on beats 1 & 3', tip: 'The Em -> C -> D -> G resolution is the emotional hook of the song.' },
    ],
    sections: [
      { id: 'strat-melody', name: 'Intro Lead Melody & Bends', goal: 'In-tune whole-step bends on B-15 with gentle vibrato', targetBpm: 95, videoStartSec: 40, videoEndSec: 210, passageId: 'wt-lead' },
      { id: 'verse-groove', name: 'Verse Arpeggio (G → D/F#)', goal: 'Clean thumb-over D/F# transition without buzzing', targetBpm: 95, videoStartSec: 220, videoEndSec: 390, passageId: 'wt-rhythm' },
      { id: 'chorus-change', name: 'Chorus (C - D - G - Em)', goal: 'Smooth dynamic lift into Em and back to Intro lead', targetBpm: 95, videoStartSec: 400, videoEndSec: 520 },
      { id: 'full-run', name: 'Full Song Play-Through', goal: 'Switch cleanly between lead hook and rhythm chords', targetBpm: 95 },
    ],
  },

  {
    id: 'aint-no-sunshine',
    title: "Ain't No Sunshine",
    artist: 'Bill Withers',
    year: 1971,
    guitar: 'nylon',
    alsoWorksOn: 'strat',
    tier: 1,
    tierLabel: 'Tier 1 · Instant Win',
    genre: 'Soul / Blues',
    key: 'Am',
    bpm: 78,
    barreLevel: 'none',
    barreSummary: 'Zero barre chords — just Am, Em, G, and a mini Dm7.',
    whyThisSong:
      'Teaches pocket, rests, and nylon-string thumb+finger plucking (`p-i-m-a`) in 5 minutes flat. Sounds deeply musical even played solo.',
    fiveMinDrill:
      'Pluck Am with p-i-m-a together, then immediately drop your right-hand palm gently onto the strings for a crisp percussive rest on beat 2.',
    rig: {
      toneNotes: 'Nylon string gives this song an intimate, woody soul warmth. On Strat, use Neck pickup with tone rolled down to 5.',
      rightHandGuide: 'Thumb (p) handles bass (E/A strings); i-m-a pluck D-G-B strings together like a keyboard chord stab.',
      tuning: 'Standard (E A D G B E)',
    },
    videos: [
      {
        id: 'ans-justin',
        label: 'JustinGuitar Easy Lesson',
        instructor: 'JustinGuitar',
        videoId: 'kYEO1wgFqFY',
        focus: 'Fingerstyle groove, rests & full song roadmap',
      },
      {
        id: 'ans-marty',
        label: 'Marty Music Tutorial',
        instructor: 'Marty Music',
        videoId: 'a25g71iwa2A',
        focus: 'Soul rhythm feel & thumb bass variations',
      },
    ],
    chords: [CHORDS.Am, CHORDS.Em, CHORDS.G_open, CHORDS.Dm7],
    passages: [
      {
        id: 'ans-groove',
        title: 'Main Soul Groove (Am → Em → G → Am)',
        sectionId: 'main-groove',
        bpm: 78,
        timeSignature: [4, 4],
        keySignature: 'Am',
        feel: 'straight',
        rightHandCue: 'p + i-m-a simultaneous pluck -> soft palm mute rest',
        coachingTip: 'The silence between chords IS the groove. Let your right hand lightly rest on the strings during the quarter rests.',
        bars: [
          {
            chord: 'Am',
            annotation: 'pluck & mute cleanly',
            events: [
              {
                duration: 1,
                notes: [
                  { str: 5, fret: 0, rh: 'p' },
                  { str: 4, fret: 2, finger: '2', rh: 'i' },
                  { str: 3, fret: 2, finger: '3', rh: 'm' },
                  { str: 2, fret: 1, finger: '1', rh: 'a' },
                ],
                cue: '1',
              },
              { duration: 1, notes: [], cue: '2 (rest)' },
              {
                duration: 1,
                notes: [
                  { str: 6, fret: 0, rh: 'p' },
                  { str: 3, fret: 0, rh: 'i' },
                  { str: 2, fret: 0, rh: 'm' },
                ],
                cue: '3 (Em)',
              },
              {
                duration: 1,
                notes: [
                  { str: 6, fret: 3, finger: '2', rh: 'p' },
                  { str: 3, fret: 0, rh: 'i' },
                  { str: 2, fret: 0, rh: 'm' },
                ],
                cue: '4 (G)',
              },
            ],
          },
          {
            chord: 'Am',
            annotation: 'let ring + bass pickup',
            events: [
              {
                duration: 2,
                notes: [
                  { str: 5, fret: 0, rh: 'p' },
                  { str: 4, fret: 2, finger: '2', rh: 'i' },
                  { str: 3, fret: 2, finger: '3', rh: 'm' },
                  { str: 2, fret: 1, finger: '1', rh: 'a' },
                ],
                cue: '1-2',
              },
              { duration: 1, notes: [], cue: '3' },
              { duration: 0.5, notes: [{ str: 6, fret: 0, rh: 'p' }], cue: '4' },
              { duration: 0.5, notes: [{ str: 6, fret: 3, finger: '3', rh: 'p' }], cue: '&' },
            ],
          },
          {
            chord: 'Em',
            annotation: 'turnaround walkdown',
            events: [
              {
                duration: 1,
                notes: [
                  { str: 6, fret: 0, rh: 'p' },
                  { str: 4, fret: 2, finger: '2', rh: 'i' },
                  { str: 3, fret: 0, rh: 'm' },
                  { str: 2, fret: 0, rh: 'a' },
                ],
                cue: '1',
              },
              { duration: 1, notes: [{ str: 6, fret: 0, rh: 'p' }], cue: '2' },
              {
                duration: 1,
                notes: [
                  { str: 4, fret: 2, finger: '2', rh: 'i' },
                  { str: 3, fret: 0, rh: 'm' },
                  { str: 2, fret: 0, rh: 'a' },
                ],
                cue: '3',
              },
              { duration: 1, notes: [], cue: '4' },
            ],
          },
          {
            chord: 'Dm7',
            annotation: 'mini 2-string index',
            events: [
              {
                duration: 1,
                notes: [
                  { str: 4, fret: 0, rh: 'p' },
                  { str: 3, fret: 2, finger: '2', rh: 'i' },
                  { str: 2, fret: 1, finger: '1', rh: 'm' },
                  { str: 1, fret: 1, finger: '1', rh: 'a' },
                ],
                cue: '1',
              },
              { duration: 1, notes: [{ str: 4, fret: 0, rh: 'p' }], cue: '2' },
              {
                duration: 1,
                notes: [
                  { str: 3, fret: 2, finger: '2', rh: 'i' },
                  { str: 2, fret: 1, finger: '1', rh: 'm' },
                  { str: 1, fret: 1, finger: '1', rh: 'a' },
                ],
                cue: '3',
              },
              { duration: 1, notes: [{ str: 5, fret: 0, rh: 'p' }], cue: '4' },
            ],
          },
        ],
      },
    ],
    roadmap: [
      { label: 'Verse Cycle (x2)', bars: ['Am - Em - G', 'Am', 'Am - Em - G', 'Am'], pattern: 'p+ima block plucks with crisp rests', tip: 'Count "1 - (rest) - 3 - 4 | 1" out loud until the pocket locks.' },
      { label: 'Turnaround ("Anytime she goes away")', bars: ['Em7', 'Em7', 'Dm7', 'Dm7', 'Am - Em - G', 'Am'], pattern: 'Steady soulful pulse on beats 1 and 3', tip: 'Use mini-barre index across B-1 & e-1 for Dm7.' },
      { label: 'Bridge ("I know, I know...")', bars: ['Am (muted percussive taps)', 'Am (build)', 'Em7', 'Dm7', 'Am'], pattern: 'Percussive palm-tap on nylon body + quiet thumb bass', tip: 'Builds massive drama before dropping back into the final verse.' },
    ],
    sections: [
      { id: 'main-groove', name: 'Main Am-Em-G Groove', goal: 'Tight rhythmic pluck + crisp right-hand rests', targetBpm: 78, videoStartSec: 40, videoEndSec: 210, passageId: 'ans-groove' },
      { id: 'turnaround', name: 'Em -> Dm7 Turnaround', goal: 'Clean Dm7 mini-barre without buzzing high-e', targetBpm: 78, videoStartSec: 220, videoEndSec: 340 },
      { id: 'full-run', name: 'Full Song + "I Know" Break', goal: 'Play entire arrangement smoothly with dynamic build', targetBpm: 78 },
    ],
  },

  {
    id: 'sunshine-of-your-love',
    title: 'Sunshine of Your Love',
    artist: 'Cream (Eric Clapton)',
    year: 1967,
    guitar: 'strat',
    tier: 1,
    tierLabel: 'Tier 1 · Instant Win',
    genre: 'Blues Rock',
    key: 'D',
    bpm: 114,
    barreLevel: 'none',
    barreSummary: 'Zero barre chords — pure blues-pentatonic riff + 3 power chords.',
    whyThisSong:
      'Instant rock-god satisfaction on your Strat, AND unlike most beginners who only learn bar 1, you\'ll finish the B-section in G and the A5-C5-G5 chorus.',
    fiveMinDrill:
      'Run the 2-bar D blues riff at 85 BPM using strict one-finger-per-fret (index fret 10, middle 11, ring 12, pinky 13).',
    rig: {
      pickupPosition: 5,
      pickupLabel: 'Pos 5 — Neck Pickup ("Woman Tone")',
      toneNotes: 'Roll Strat Neck Tone knob down to 2–3, medium overdrive/fuzz. Gives that thick, vocal Clapton creaminess.',
      rightHandGuide: 'Alternate picking on the 8th-note blues walk; crisp downstrokes on the chorus power chords.',
      tuning: 'Standard (E A D G B E)',
    },
    videos: [
      {
        id: 'soyl-justin',
        label: 'JustinGuitar Complete Lesson',
        instructor: 'JustinGuitar',
        videoId: 'AL0NDmLbRJ4',
        focus: 'Main riff, G-section shift & chorus power chords',
      },
      {
        id: 'soyl-marty',
        label: 'Marty Music Tutorial',
        instructor: 'Marty Music',
        videoId: 'Ouo2Ek2S_Lo',
        focus: 'Classic rock feel, blues curls & Woman Tone tips',
      },
    ],
    chords: [CHORDS.A5, CHORDS.C5, CHORDS.G5],
    passages: [
      {
        id: 'soyl-riff',
        title: 'Main Riff in D Blues (10th Position)',
        sectionId: 'main-riff',
        bpm: 114,
        timeSignature: [4, 4],
        keySignature: 'D',
        feel: 'straight',
        rightHandCue: 'Down-Up alternate picking; add a subtle quarter-step blues curl on E-13',
        coachingTip: 'Keep your index finger hovering over fret 10 — the entire riff sits inside one 4-fret blues box!',
        bars: [
          {
            chord: 'D5',
            annotation: '10th position D blues box',
            events: [
              { duration: 0.5, notes: [{ str: 4, fret: 12, finger: '3', rh: 'D' }], cue: '1' },
              { duration: 0.5, notes: [{ str: 4, fret: 12, finger: '3', rh: 'U' }], cue: '&' },
              { duration: 0.5, notes: [{ str: 4, fret: 10, finger: '1', rh: 'D' }], cue: '2' },
              { duration: 0.5, notes: [{ str: 4, fret: 12, finger: '3', rh: 'U' }], cue: '&' },
              { duration: 0.5, notes: [], cue: '3' },
              { duration: 0.5, notes: [{ str: 5, fret: 12, finger: '3', rh: 'D' }], cue: '&' },
              { duration: 0.5, notes: [{ str: 5, fret: 11, finger: '2', rh: 'U' }], cue: '4' },
              { duration: 0.5, notes: [{ str: 5, fret: 10, finger: '1', rh: 'D' }], cue: '&' },
            ],
          },
          {
            chord: 'D5',
            annotation: 'quarter bend on E-13 (F)',
            events: [
              { duration: 1, notes: [{ str: 6, fret: 10, finger: '1', rh: 'D' }], cue: '1' },
              { duration: 1, notes: [{ str: 6, fret: 13, tech: 'b', finger: '4', rh: 'D' }], cue: '2' },
              { duration: 1, notes: [{ str: 6, fret: 10, finger: '1', rh: 'D' }], cue: '3' },
              { duration: 1, notes: [], cue: '4' },
            ],
          },
          {
            chord: 'G5',
            annotation: 'B-section: exact same shape 1 string higher!',
            events: [
              { duration: 0.5, notes: [{ str: 3, fret: 12, finger: '3', rh: 'D' }], cue: '1' },
              { duration: 0.5, notes: [{ str: 3, fret: 12, finger: '3', rh: 'U' }], cue: '&' },
              { duration: 0.5, notes: [{ str: 3, fret: 10, finger: '1', rh: 'D' }], cue: '2' },
              { duration: 0.5, notes: [{ str: 3, fret: 12, finger: '3', rh: 'U' }], cue: '&' },
              { duration: 0.5, notes: [], cue: '3' },
              { duration: 0.5, notes: [{ str: 4, fret: 12, finger: '3', rh: 'D' }], cue: '&' },
              { duration: 0.5, notes: [{ str: 4, fret: 11, finger: '2', rh: 'U' }], cue: '4' },
              { duration: 0.5, notes: [{ str: 4, fret: 10, finger: '1', rh: 'D' }], cue: '&' },
            ],
          },
          {
            chord: 'G5',
            annotation: 'blues curl on A-13',
            events: [
              { duration: 1, notes: [{ str: 5, fret: 10, finger: '1', rh: 'D' }], cue: '1' },
              { duration: 1, notes: [{ str: 5, fret: 13, tech: 'b', finger: '4', rh: 'D' }], cue: '2' },
              { duration: 1, notes: [{ str: 5, fret: 10, finger: '1', rh: 'D' }], cue: '3' },
              { duration: 1, notes: [], cue: '4' },
            ],
          },
        ],
      },
    ],
    roadmap: [
      { label: 'Verse A (x4)', bars: ['D Riff (2 bars)', 'D Riff (2 bars)', 'D Riff (2 bars)', 'D Riff (2 bars)'], pattern: 'Heavy blues groove — emphasize the Ab blue note (A-11)', tip: 'Count the beat-3 rest cleanly so you don\'t rush the chromatic walkdown.' },
      { label: 'Verse B (x2) + Return', bars: ['G Riff (2 bars)', 'G Riff (2 bars)', 'D Riff (2 bars)', 'D Riff (2 bars)'], pattern: 'Exact same finger pattern shifted 1 string toward the floor', tip: 'Watch the jump from low E-10 to G-12 cleanly.' },
      { label: 'Chorus ("I\'ve been waiting so long...")', bars: ['A5', 'C5 - G5', 'A5', 'C5 - G5', 'A5', 'C5 - G5', 'A5 (hold)'], pattern: 'Punchy eighth-note rock downstrokes', tip: 'Slide cleanly from fret 5 (A5) to fret 3 (C5/G5) — zero full barres!' },
    ],
    sections: [
      { id: 'main-riff', name: 'D Blues Main Riff', goal: 'Clean 1-finger-per-fret execution with blues curl', targetBpm: 114, videoStartSec: 45, videoEndSec: 220, passageId: 'soyl-riff' },
      { id: 'g-shift', name: 'G-Section Shift', goal: 'Seamless jump from D-riff to G-riff and back', targetBpm: 114, videoStartSec: 230, videoEndSec: 340 },
      { id: 'chorus-power', name: 'Chorus (A5 - C5 - G5)', goal: 'Tight power-chord changes locked to the beat', targetBpm: 114, videoStartSec: 350, videoEndSec: 470 },
      { id: 'full-run', name: 'Full 12-Bar Song Run', goal: 'Play full Verse A + B + Chorus cycle at 105+ BPM', targetBpm: 114 },
    ],
  },

  // ======================== TIER 2: STRAT GROOVES & NYLON FINGERSTYLE ========================
  {
    id: 'is-there-anybody-out-there',
    title: 'Is There Anybody Out There?',
    artist: 'Pink Floyd',
    year: 1979,
    guitar: 'nylon',
    tier: 2,
    tierLabel: 'Tier 2 · Nylon Fingerstyle',
    genre: 'Classic Rock Classical',
    key: 'Am',
    bpm: 86,
    barreLevel: 'none',
    barreSummary: 'Zero barre chords — pure right-hand classical arpeggio elegance.',
    whyThisSong:
      'Literally recorded on a classical nylon-string guitar for The Wall. Builds rock-solid right-hand fingerpicking independence while sounding haunting and impressive.',
    fiveMinDrill:
      'Hold a plain Am chord and cycle p-i-m-a-m-i on your nylon at 68 BPM with zero tension in your right wrist. Then add the 1-finger chromatic bass walk on the D string (2 -> 3 -> 4 -> 3 -> 2).',
    rig: {
      toneNotes: 'Made for your nylon string! Play slightly closer to the rosette (soundhole) for dark, warm sustain.',
      rightHandGuide: 'Assign thumb (p) to A & D strings, index (i) to G, middle (m) to B, ring (a) to high e.',
      tuning: 'Standard (E A D G B E)',
    },
    videos: [
      {
        id: 'itaot-gl365',
        label: 'GuitarLessons365 Complete Lesson',
        instructor: 'Carl Brown (GL365)',
        videoId: 'xq5SYL3PJUw',
        focus: 'Accurate note-for-note fingerpicking transcription',
      },
      {
        id: 'itaot-mt',
        label: 'MT Guitar Fingerstyle Tutorial',
        instructor: 'MT Guitar',
        videoId: 'xlmUxXKDwsM',
        focus: 'Slow right-hand p-i-m-a camera closeup',
      },
    ],
    chords: [CHORDS.Am, CHORDS.Fmaj7, CHORDS.Dm, CHORDS.C, CHORDS.G_open],
    passages: [
      {
        id: 'itaot-arpeggio',
        title: 'Main Haunting Am Arpeggio (Chromatic D-String Bass)',
        sectionId: 'am-arpeggio',
        bpm: 86,
        timeSignature: [4, 4],
        keySignature: 'Am',
        feel: 'straight',
        rightHandCue: 'p - p - i - m - a - m - i - m (let every note ring like a harp!)',
        coachingTip: 'Keep index on B-1 and middle on G-2 glued down while your ring/pinky walk the bass on D-2 -> D-3 -> D-4 -> D-3.',
        bars: [
          {
            chord: 'Am',
            annotation: 'let all notes ring',
            events: [
              { duration: 0.5, notes: [{ str: 5, fret: 0, rh: 'p' }], cue: '1' },
              { duration: 0.5, notes: [{ str: 4, fret: 2, finger: '2', rh: 'p' }], cue: '&' },
              { duration: 0.5, notes: [{ str: 3, fret: 2, finger: '3', rh: 'i' }], cue: '2' },
              { duration: 0.5, notes: [{ str: 2, fret: 1, finger: '1', rh: 'm' }], cue: '&' },
              { duration: 0.5, notes: [{ str: 1, fret: 0, rh: 'a' }], cue: '3' },
              { duration: 0.5, notes: [{ str: 2, fret: 1, finger: '1', rh: 'm' }], cue: '&' },
              { duration: 0.5, notes: [{ str: 3, fret: 2, finger: '3', rh: 'i' }], cue: '4' },
              { duration: 0.5, notes: [{ str: 2, fret: 1, finger: '1', rh: 'm' }], cue: '&' },
            ],
          },
          {
            chord: 'Fmaj7',
            annotation: 'bass rises to D-3 (F)',
            events: [
              { duration: 0.5, notes: [{ str: 5, fret: 0, rh: 'p' }], cue: '1' },
              { duration: 0.5, notes: [{ str: 4, fret: 3, finger: '3', rh: 'p' }], cue: '&' },
              { duration: 0.5, notes: [{ str: 3, fret: 2, finger: '2', rh: 'i' }], cue: '2' },
              { duration: 0.5, notes: [{ str: 2, fret: 1, finger: '1', rh: 'm' }], cue: '&' },
              { duration: 0.5, notes: [{ str: 1, fret: 0, rh: 'a' }], cue: '3' },
              { duration: 0.5, notes: [{ str: 2, fret: 1, finger: '1', rh: 'm' }], cue: '&' },
              { duration: 0.5, notes: [{ str: 3, fret: 2, finger: '2', rh: 'i' }], cue: '4' },
              { duration: 0.5, notes: [{ str: 2, fret: 1, finger: '1', rh: 'm' }], cue: '&' },
            ],
          },
          {
            chord: 'Am6/F#',
            annotation: 'pinky reaches D-4 (F#)',
            events: [
              { duration: 0.5, notes: [{ str: 5, fret: 0, rh: 'p' }], cue: '1' },
              { duration: 0.5, notes: [{ str: 4, fret: 4, finger: '4', rh: 'p' }], cue: '&' },
              { duration: 0.5, notes: [{ str: 3, fret: 2, finger: '2', rh: 'i' }], cue: '2' },
              { duration: 0.5, notes: [{ str: 2, fret: 1, finger: '1', rh: 'm' }], cue: '&' },
              { duration: 0.5, notes: [{ str: 1, fret: 0, rh: 'a' }], cue: '3' },
              { duration: 0.5, notes: [{ str: 2, fret: 1, finger: '1', rh: 'm' }], cue: '&' },
              { duration: 0.5, notes: [{ str: 3, fret: 2, finger: '2', rh: 'i' }], cue: '4' },
              { duration: 0.5, notes: [{ str: 2, fret: 1, finger: '1', rh: 'm' }], cue: '&' },
            ],
          },
          {
            chord: 'Fmaj7 → Am',
            annotation: 'walk back down 3 -> 2',
            events: [
              { duration: 0.5, notes: [{ str: 4, fret: 3, finger: '3', rh: 'p' }], cue: '1' },
              { duration: 0.5, notes: [{ str: 3, fret: 2, finger: '2', rh: 'i' }], cue: '&' },
              { duration: 0.5, notes: [{ str: 2, fret: 1, finger: '1', rh: 'm' }], cue: '2' },
              { duration: 0.5, notes: [{ str: 1, fret: 0, rh: 'a' }], cue: '&' },
              { duration: 0.5, notes: [{ str: 4, fret: 2, finger: '2', rh: 'p' }], cue: '3' },
              { duration: 0.5, notes: [{ str: 3, fret: 2, finger: '3', rh: 'i' }], cue: '&' },
              { duration: 0.5, notes: [{ str: 2, fret: 1, finger: '1', rh: 'm' }], cue: '4' },
              { duration: 0.5, notes: [{ str: 1, fret: 0, rh: 'a' }], cue: '&' },
            ],
          },
        ],
      },
    ],
    roadmap: [
      { label: 'Theme A (x2)', bars: ['Am', 'Fmaj7/A', 'Am6/F#', 'Fmaj7 → Am'], pattern: 'Continuous classical 8th-note arpeggio', tip: 'Arch your left-hand index so open high-e rings crystal clear.' },
      { label: 'Theme B (C -> G -> Am Lift)', bars: ['C', 'G/B', 'Am', 'Dm/A', 'Am'], pattern: 'Descending bass A-3 -> A-2 -> A-0', tip: 'Swell the volume slightly as the melody rises on the B string (fret 3 -> 1 -> 0).' },
      { label: 'Final Resolution', bars: ['Am (harmonic shimmer / slow roll)'], pattern: 'Slow ritardando roll from A-0 up to e-0', tip: 'A complete 90-second nylon-string showpiece you can play anywhere!' },
    ],
    sections: [
      { id: 'am-arpeggio', name: 'Theme A (Chromatic Bass Walk)', goal: 'Even 8th-note p-i-m-a arpeggio with zero buzz on high-e', targetBpm: 86, videoStartSec: 40, videoEndSec: 230, passageId: 'itaot-arpeggio' },
      { id: 'theme-b', name: 'Theme B (C → G/B → Am)', goal: 'Smooth melody transitions on B string', targetBpm: 86, videoStartSec: 240, videoEndSec: 410 },
      { id: 'full-run', name: 'Complete Instrumental Piece', goal: 'Play start to finish with expressive classical rubato', targetBpm: 86 },
    ],
  },

  {
    id: 'hey-joe',
    title: 'Hey Joe',
    artist: 'Jimi Hendrix',
    year: 1966,
    guitar: 'strat',
    alsoWorksOn: 'nylon',
    tier: 2,
    tierLabel: 'Tier 2 · Strat Grooves',
    genre: 'Classic Rock / Blues',
    key: 'E',
    bpm: 82,
    barreLevel: 'none',
    barreSummary: 'Zero barre chords! Just C - G - D - A - E cycling around the Circle of Fifths.',
    whyThisSong:
      'Your first real Jimi Hendrix song from start to finish! Zero barre chords, an unforgettable intro double-stop slide, and the legendary chromatic bass turnaround.',
    fiveMinDrill:
      'Loop C (2 beats) -> G (2 beats) -> D (2 beats) -> A (2 beats) -> E (2 full bars) at 72 BPM. On the second bar of E, drop in the low-string chromatic walkup!',
    rig: {
      pickupPosition: 5,
      pickupLabel: 'Pos 5 — Neck Pickup',
      toneNotes: 'Clean-to-edge-of-breakup tube amp vibe. Roll Strat Volume to 7 for sweet verse chords, 10 for the intro lick.',
      rightHandGuide: 'Loose bluesy swing on the chord groove; crisp alternate picking on the chromatic unison bass walk.',
      tuning: 'Standard (E A D G B E)',
    },
    videos: [
      {
        id: 'hj-justin',
        label: 'JustinGuitar Easy Hey Joe',
        instructor: 'JustinGuitar',
        videoId: 'i_x7dbbskeU',
        focus: 'Intro riff, C-G-D-A-E cycle & bass walkup',
      },
      {
        id: 'hj-solo',
        label: 'JustinGuitar Hey Joe Solo',
        instructor: 'JustinGuitar',
        videoId: '3o2lfpR3c_A',
        focus: 'Bonus: iconic E minor pentatonic solo breakdown',
      },
    ],
    chords: [CHORDS.C, CHORDS.G_open, CHORDS.D, CHORDS.A, CHORDS.E],
    passages: [
      {
        id: 'hj-intro',
        title: 'Hendrix Intro Lick & C-G-D-A-E Turnaround',
        sectionId: 'intro-lick',
        bpm: 82,
        timeSignature: [4, 4],
        keySignature: 'E',
        feel: 'straight',
        rightHandCue: 'Let open high-e ring against the B-string 3/5 slide!',
        coachingTip: 'The secret to the Hendrix sound here is letting the open high-e string ring out while you slide from B-3 to B-5.',
        bars: [
          {
            chord: 'E',
            annotation: 'slide B-3/5 w/ open high-e',
            events: [
              {
                duration: 0.5,
                notes: [
                  { str: 2, fret: 3, finger: '2', rh: 'D' },
                  { str: 1, fret: 0 },
                ],
                cue: '1',
              },
              {
                duration: 0.5,
                notes: [
                  { str: 2, fret: 5, tech: '/', finger: '2' },
                  { str: 1, fret: 0 },
                ],
                cue: '&',
              },
              { duration: 0.5, notes: [{ str: 3, fret: 4, finger: '2', rh: 'D' }], cue: '2' },
              { duration: 0.5, notes: [{ str: 3, fret: 2, tech: '\\', finger: '2' }], cue: '&' },
              { duration: 0.5, notes: [{ str: 3, fret: 0, rh: 'D' }], cue: '3' },
              { duration: 0.5, notes: [{ str: 4, fret: 2, finger: '2', rh: 'U' }], cue: '&' },
              { duration: 1, notes: [{ str: 6, fret: 0, rh: 'D' }], cue: '4' },
            ],
          },
          {
            chord: 'C → G',
            annotation: '2 beats per chord',
            events: [
              {
                duration: 1,
                notes: [
                  { str: 5, fret: 3, finger: '3', rh: 'D' },
                  { str: 4, fret: 2, finger: '2' },
                  { str: 3, fret: 0 },
                  { str: 2, fret: 1, finger: '1' },
                ],
                cue: '1 (C)',
              },
              {
                duration: 1,
                notes: [
                  { str: 4, fret: 2, finger: '2', rh: 'U' },
                  { str: 3, fret: 0 },
                  { str: 2, fret: 1, finger: '1' },
                ],
                cue: '2',
              },
              {
                duration: 1,
                notes: [
                  { str: 6, fret: 3, finger: '2', rh: 'D' },
                  { str: 5, fret: 2, finger: '1' },
                  { str: 3, fret: 0 },
                  { str: 1, fret: 3, finger: '3' },
                ],
                cue: '3 (G)',
              },
              {
                duration: 1,
                notes: [
                  { str: 4, fret: 0, rh: 'U' },
                  { str: 3, fret: 0 },
                  { str: 2, fret: 0 },
                ],
                cue: '4',
              },
            ],
          },
          {
            chord: 'D → A',
            events: [
              {
                duration: 1,
                notes: [
                  { str: 4, fret: 0, rh: 'D' },
                  { str: 3, fret: 2, finger: '1' },
                  { str: 2, fret: 3, finger: '3' },
                  { str: 1, fret: 2, finger: '2' },
                ],
                cue: '1 (D)',
              },
              {
                duration: 1,
                notes: [
                  { str: 3, fret: 2, finger: '1', rh: 'U' },
                  { str: 2, fret: 3, finger: '3' },
                  { str: 1, fret: 2, finger: '2' },
                ],
                cue: '2',
              },
              {
                duration: 1,
                notes: [
                  { str: 5, fret: 0, rh: 'D' },
                  { str: 4, fret: 2, finger: '1' },
                  { str: 3, fret: 2, finger: '2' },
                  { str: 2, fret: 2, finger: '3' },
                ],
                cue: '3 (A)',
              },
              {
                duration: 1,
                notes: [
                  { str: 4, fret: 2, finger: '1', rh: 'U' },
                  { str: 3, fret: 2, finger: '2' },
                  { str: 2, fret: 2, finger: '3' },
                ],
                cue: '4',
              },
            ],
          },
          {
            chord: 'E',
            annotation: 'Hendrix bass walkup',
            events: [
              {
                duration: 1,
                notes: [
                  { str: 6, fret: 0, rh: 'D' },
                  { str: 5, fret: 2, finger: '2' },
                  { str: 4, fret: 2, finger: '3' },
                  { str: 3, fret: 1, finger: '1' },
                ],
                cue: '1 (E)',
              },
              { duration: 0.5, notes: [{ str: 6, fret: 0, rh: 'D' }], cue: '2' },
              { duration: 0.5, notes: [{ str: 6, fret: 3, finger: '3', rh: 'U' }], cue: '&' },
              { duration: 0.5, notes: [{ str: 5, fret: 0, rh: 'D' }], cue: '3' },
              { duration: 0.5, notes: [{ str: 5, fret: 1, finger: '1', rh: 'U' }], cue: '&' },
              { duration: 0.5, notes: [{ str: 5, fret: 2, finger: '2', rh: 'D' }], cue: '4' },
              { duration: 0.5, notes: [{ str: 5, fret: 3, finger: '3', rh: 'U' }], cue: '&' },
            ],
          },
        ],
      },
    ],
    roadmap: [
      { label: 'Intro Lick', bars: ['E (double-stop slide)', 'C - G', 'D - A', 'E', 'E (walkup)'], pattern: 'Signature Strat slide + big open E ring', tip: 'Hammer-on A-0 -> A-2 inside the E chord for authentic Jimi spice.' },
      { label: 'Entire Song Cycle (Repeats throughout!)', bars: ['C (2 beats) | G (2 beats)', 'D (2 beats) | A (2 beats)', 'E (4 beats)', 'E (4 beats)'], pattern: 'D - D U - U D U (split 2 beats each on C-G and D-A)', tip: 'The whole song is literally this 4-bar loop — once it clicks, you know 100% of the structure!' },
      { label: 'Chromatic Unison Break (After Solo)', bars: ['E-0..3 (C)', 'E-0..3 (G)', 'A-2..5 (D)', 'E-2..5 (A)', 'A-0..2 -> E'], pattern: 'Eighth-note chromatic climb on low E & A strings', tip: 'Start slow at 65 BPM — it sounds massive when locked with the drums!' },
    ],
    sections: [
      { id: 'intro-lick', name: 'Intro Double-Stop Lick', goal: 'Clean B-3/5 slide with open high-e ringing', targetBpm: 82, videoStartSec: 35, videoEndSec: 170, passageId: 'hj-intro' },
      { id: 'chord-cycle', name: 'C-G-D-A-E Chord Cycle', goal: 'Smooth 2-beat chord changes without stopping right hand', targetBpm: 82, videoStartSec: 180, videoEndSec: 360 },
      { id: 'bass-break', name: 'Chromatic Bass Turnaround', goal: 'Clean low-string unison walk back to E', targetBpm: 82, videoStartSec: 370, videoEndSec: 490 },
      { id: 'full-run', name: 'Full Song + E Minor Pentatonic Jam', goal: 'Play full song & sprinkle 2-bar E pentatonic fills on E', targetBpm: 82 },
    ],
  },

  {
    id: 'breathe-pink-floyd',
    title: 'Breathe (In The Air)',
    artist: 'Pink Floyd',
    year: 1973,
    guitar: 'strat',
    alsoWorksOn: 'nylon',
    tier: 2,
    tierLabel: 'Tier 2 · Lush Strat Chords',
    genre: 'Classic Rock / Psychedelic',
    key: 'Em',
    bpm: 64,
    barreLevel: 'step-up',
    barreSummary: 'Almost all dreamy open voicings; Bm7 has an effortless no-barre option.',
    whyThisSong:
      'Makes a Strat sound like a million bucks at a slow, relaxing 64 BPM. Expands your chord palette (Em9, Cmaj7, Fmaj7, D7#9 Hendrix chord) without barre pain.',
    fiveMinDrill:
      'Rock back and forth between Em9 (0-2-0-0-3-2) and A7 (x-0-2-0-2-0) for 2 minutes, letting every string bloom cleanly.',
    rig: {
      pickupPosition: 4,
      pickupLabel: 'Pos 4 — Neck + Middle ("Glass & Bell")',
      toneNotes: 'Clean Fender amp tone, slow Uni-Vibe or phaser + warm delay/reverb. Effortless Dark Side of the Moon atmosphere.',
      rightHandGuide: 'Slow, floating brush strums with occasional single-string bass picks between chords.',
      tuning: 'Standard (E A D G B E)',
    },
    videos: [
      {
        id: 'breathe-justin',
        label: 'JustinGuitar "The RIGHT Way"',
        instructor: 'JustinGuitar',
        videoId: 'BN68Didl7y0',
        focus: 'Authentic Gilmour voicings (Em9, A7, Cmaj7, D7#9)',
      },
      {
        id: 'breathe-marty',
        label: 'Marty Music Lesson',
        instructor: 'Marty Music',
        videoId: 'LZwuvF5x1wE',
        focus: 'Relaxed strum feel & chord transition tips',
      },
    ],
    chords: [CHORDS.Em9, CHORDS.A7, CHORDS.Cmaj7, CHORDS.Bm7, CHORDS.Fmaj7, CHORDS.G_open, CHORDS['D7#9'], CHORDS['D7b9']],
    passages: [
      {
        id: 'breathe-verse',
        title: 'Verse Groove (Em9 ↔ A7) & Chorus Lift',
        sectionId: 'verse-groove',
        bpm: 64,
        timeSignature: [4, 4],
        keySignature: 'Em',
        feel: 'straight',
        rightHandCue: 'Soft bass pluck on beat 1 -> shimmering downward roll on beats 2 & 4',
        coachingTip: 'On Em9, arch finger 2 on high-e fret 2 so the open G string rings out cleanly.',
        bars: [
          {
            chord: 'Em9',
            annotation: 'let open D & G bloom',
            events: [
              { duration: 1, notes: [{ str: 6, fret: 0, rh: 'D' }], cue: '1' },
              {
                duration: 1,
                notes: [
                  { str: 4, fret: 0, rh: 'D' },
                  { str: 3, fret: 0 },
                  { str: 2, fret: 3, finger: '3' },
                  { str: 1, fret: 2, finger: '2' },
                ],
                cue: '2',
              },
              { duration: 0.5, notes: [{ str: 3, fret: 0, rh: 'D' }], cue: '3' },
              { duration: 0.5, notes: [{ str: 2, fret: 3, finger: '3', rh: 'U' }], cue: '&' },
              {
                duration: 1,
                notes: [
                  { str: 3, fret: 0, rh: 'D' },
                  { str: 2, fret: 3, finger: '3' },
                  { str: 1, fret: 2, finger: '2' },
                ],
                cue: '4',
              },
            ],
          },
          {
            chord: 'A7',
            annotation: 'warm Dorian lift',
            events: [
              { duration: 1, notes: [{ str: 5, fret: 0, rh: 'D' }], cue: '1' },
              {
                duration: 1,
                notes: [
                  { str: 4, fret: 2, finger: '2', rh: 'D' },
                  { str: 3, fret: 0 },
                  { str: 2, fret: 2, finger: '3' },
                  { str: 1, fret: 0 },
                ],
                cue: '2',
              },
              { duration: 0.5, notes: [{ str: 3, fret: 0, rh: 'D' }], cue: '3' },
              { duration: 0.5, notes: [{ str: 2, fret: 2, finger: '3', rh: 'U' }], cue: '&' },
              {
                duration: 1,
                notes: [
                  { str: 4, fret: 2, finger: '2', rh: 'D' },
                  { str: 3, fret: 0 },
                  { str: 2, fret: 2, finger: '3' },
                ],
                cue: '4',
              },
            ],
          },
          {
            chord: 'Cmaj7',
            annotation: 'Chorus ("For long you live...")',
            events: [
              { duration: 1, notes: [{ str: 5, fret: 3, finger: '3', rh: 'D' }], cue: '1' },
              {
                duration: 1.5,
                notes: [
                  { str: 4, fret: 2, finger: '2', rh: 'D' },
                  { str: 3, fret: 0 },
                  { str: 2, fret: 0 },
                  { str: 1, fret: 0 },
                ],
                cue: '2',
              },
              { duration: 0.5, notes: [{ str: 2, fret: 0, rh: 'U' }], cue: '&' },
              { duration: 1, notes: [{ str: 3, fret: 0, rh: 'D' }], cue: '4' },
            ],
          },
          {
            chord: 'Bm7',
            annotation: 'no-barre open Bm7 option!',
            events: [
              { duration: 1, notes: [{ str: 5, fret: 2, finger: '1', rh: 'D' }], cue: '1' },
              {
                duration: 1.5,
                notes: [
                  { str: 4, fret: 0, rh: 'D' },
                  { str: 3, fret: 2, finger: '2' },
                  { str: 2, fret: 0 },
                  { str: 1, fret: 2, finger: '3' },
                ],
                cue: '2',
              },
              { duration: 0.5, notes: [{ str: 2, fret: 0, rh: 'U' }], cue: '&' },
              { duration: 1, notes: [{ str: 3, fret: 2, finger: '2', rh: 'D' }], cue: '4' },
            ],
          },
        ],
      },
    ],
    roadmap: [
      { label: 'Verse (x4)', bars: ['Em9', 'A7', 'Em9', 'A7'], pattern: 'Floating slow brush + bass pickup', tip: 'Hold back on volume — let the space breathe.' },
      { label: 'Chorus ("For long you live and high you fly")', bars: ['Cmaj7', 'Bm7', 'Fmaj7', 'G', 'D7#9 (2 beats) | D7b9 (2 beats)'], pattern: 'Big lush whole-bar chords -> sharp dramatic D7#9 -> D7b9 turnaround', tip: 'D7#9 -> D7b9 is the most iconic moment on Dark Side of the Moon, and it needs ZERO barres!' },
      { label: 'Verse 2 & Outro', bars: ['Em9', 'A7 (repeat)', 'Chorus', 'Resolve Em'], pattern: 'Return to hypnotic Em9 <-> A7 pulse', tip: 'Super relaxing 5-minute unwind song after work.' },
    ],
    sections: [
      { id: 'verse-groove', name: 'Verse (Em9 ↔ A7)', goal: 'Crystal-clear open strings & unhurried 64 BPM feel', targetBpm: 64, videoStartSec: 50, videoEndSec: 210, passageId: 'breathe-verse' },
      { id: 'chorus-chords', name: 'Chorus (Cmaj7 - Bm7 - Fmaj7 - G)', goal: 'Smooth switch into Bm7 and Fmaj7', targetBpm: 64, videoStartSec: 220, videoEndSec: 390 },
      { id: 'hendrix-turn', name: 'D7#9 → D7b9 Turnaround', goal: 'Clean 4th-position jump and drop back to Em9', targetBpm: 64, videoStartSec: 400, videoEndSec: 510 },
      { id: 'full-run', name: 'Complete Track Play-Through', goal: 'Play full album arrangement smoothly', targetBpm: 64 },
    ],
  },

  {
    id: 'californication',
    title: 'Californication',
    artist: 'Red Hot Chili Peppers',
    year: 1999,
    guitar: 'strat',
    alsoWorksOn: 'nylon',
    tier: 2,
    tierLabel: 'Tier 2 · Strat Arpeggios',
    genre: 'Alt Rock / Funk Rock',
    key: 'Am',
    bpm: 96,
    barreLevel: 'step-up',
    barreSummary: 'Verse & Chorus have ZERO barres! Only the short pre-chorus introduces F#m & Bm (easy alternatives ready).',
    whyThisSong:
      'Frusciante Strat magic. The entire verse uses gorgeous single-note open-string arpeggios that immediately train finger accuracy and string skipping.',
    fiveMinDrill:
      'Loop just the 2-bar Am -> Fadd9 verse riff at 76 BPM. Focus on letting the open B and open G strings ring cleanly!',
    rig: {
      pickupPosition: 5,
      pickupLabel: 'Pos 5 — Neck Pickup',
      toneNotes: 'Clean Fender/Marshall edge-of-breakup tone, slight compression, zero heavy distortion so every single arpeggio note sparkles.',
      rightHandGuide: 'Strict alternate picking on the verse arpeggio; crisp, driving strumming when the chorus hits.',
      tuning: 'Standard (E A D G B E)',
    },
    videos: [
      {
        id: 'calif-justin',
        label: 'JustinGuitar Full Song',
        instructor: 'JustinGuitar',
        videoId: 'yX0W0UCv7z0',
        focus: 'Verse riff, chorus chords, bridge & solo',
      },
      {
        id: 'calif-easy',
        label: 'JustinGuitar Easy Beginner Riff',
        instructor: 'JustinGuitar',
        videoId: 'emFaTjKbBIQ',
        focus: 'Gentle stripped-down verse riff & barre workarounds',
      },
      {
        id: 'calif-marty',
        label: 'Marty Music Lesson',
        instructor: 'Marty Music',
        videoId: 'ryGJpnT98-E',
        focus: 'Frusciante tone, muting & solo phrasing',
      },
    ],
    chords: [CHORDS.Am, CHORDS.Fmaj7, CHORDS.C, CHORDS.G_open, CHORDS.Dm, CHORDS['F#m'], CHORDS.D, CHORDS.Bm],
    passages: [
      {
        id: 'calif-verse',
        title: 'Iconic Verse Arpeggio (Am → Fadd9)',
        sectionId: 'verse-riff',
        bpm: 96,
        timeSignature: [4, 4],
        keySignature: 'Am',
        feel: 'straight',
        rightHandCue: 'Alternate pick cleanly across strings — don\'t let fingers flatten onto open B or G',
        coachingTip: 'On the F bar, fret E-1 with your index (or Strat thumb!) and keep G string totally open for that melancholic Frusciante chime.',
        bars: [
          {
            chord: 'Am',
            annotation: 'open B string sparkle',
            events: [
              { duration: 0.5, notes: [{ str: 5, fret: 0, rh: 'D' }], cue: '1' },
              { duration: 0.5, notes: [{ str: 4, fret: 2, finger: '2', rh: 'U' }], cue: '&' },
              { duration: 1, notes: [{ str: 2, fret: 0, rh: 'D' }], cue: '2' },
              { duration: 0.5, notes: [{ str: 2, fret: 1, finger: '1', rh: 'U' }], cue: '3' },
              { duration: 1, notes: [{ str: 3, fret: 2, finger: '3', rh: 'D' }], cue: '&' },
              { duration: 0.5, notes: [{ str: 3, fret: 0, rh: 'U' }], cue: '4&' },
            ],
          },
          {
            chord: 'Fadd9',
            annotation: 'thumb or index on E-1, open G',
            events: [
              { duration: 0.5, notes: [{ str: 6, fret: 1, finger: '1', rh: 'D' }], cue: '1' },
              { duration: 0.5, notes: [{ str: 5, fret: 3, finger: '3', rh: 'U' }], cue: '&' },
              { duration: 1, notes: [{ str: 3, fret: 0, rh: 'D' }], cue: '2' },
              { duration: 0.5, notes: [{ str: 3, fret: 2, finger: '2', rh: 'U' }], cue: '3' },
              { duration: 0.5, notes: [{ str: 4, fret: 3, finger: '4', rh: 'D' }], cue: '&' },
              { duration: 0.5, notes: [{ str: 3, fret: 0, rh: 'U' }], cue: '4' },
              { duration: 0.5, notes: [{ str: 3, fret: 2, finger: '2', rh: 'D' }], cue: '&' },
            ],
          },
          {
            chord: 'Am',
            annotation: 'add quick B-0h1p0 ornament',
            events: [
              { duration: 0.5, notes: [{ str: 5, fret: 0, rh: 'D' }], cue: '1' },
              { duration: 0.5, notes: [{ str: 4, fret: 2, finger: '2', rh: 'U' }], cue: '&' },
              { duration: 0.5, notes: [{ str: 2, fret: 0, rh: 'D' }], cue: '2' },
              { duration: 0.5, notes: [{ str: 2, fret: 1, tech: 'h', finger: '1' }], cue: '&' },
              { duration: 0.5, notes: [{ str: 2, fret: 0, tech: 'p' }], cue: '3' },
              { duration: 1.5, notes: [{ str: 3, fret: 2, finger: '3', rh: 'D' }], cue: '&-4' },
            ],
          },
          {
            chord: 'Fadd9',
            annotation: 'walk cleanly back to Am',
            events: [
              { duration: 0.5, notes: [{ str: 6, fret: 1, finger: '1', rh: 'D' }], cue: '1' },
              { duration: 0.5, notes: [{ str: 5, fret: 3, finger: '3', rh: 'U' }], cue: '&' },
              { duration: 1, notes: [{ str: 3, fret: 0, rh: 'D' }], cue: '2' },
              { duration: 0.5, notes: [{ str: 3, fret: 2, finger: '2', rh: 'U' }], cue: '3' },
              { duration: 0.5, notes: [{ str: 4, fret: 3, finger: '4', rh: 'D' }], cue: '&' },
              { duration: 0.5, notes: [{ str: 4, fret: 2, finger: '2', rh: 'U' }], cue: '4' },
              { duration: 0.5, notes: [{ str: 4, fret: 0, rh: 'D' }], cue: '&' },
            ],
          },
        ],
      },
    ],
    roadmap: [
      { label: 'Intro & Verse', bars: ['Am (riff)', 'Fadd9 (riff)', 'repeat x4', 'C', 'G', 'Fmaj7', 'Dm'], pattern: 'Clean arpeggio riff -> open chord lift at end of verse', tip: 'The C -> G -> Fmaj7 -> Dm lift uses zero barres!' },
      { label: 'Chorus ("Dream of Californication")', bars: ['C', 'G', 'Dm', 'Am', 'C', 'G', 'Dm'], pattern: 'Steady 8th-note driving rock strum (D D U U D U)', tip: 'Four open chords you already know — crank the energy here!' },
      { label: 'Solo Bridge (Optional Barre Step-Up)', bars: ['F#m', 'D', 'F#m', 'D', 'Bm', 'D', 'A', 'E'], pattern: '2 bars per chord — super slow chord changes', tip: 'Toggle "Easy Voicings" to use thumb F#m7 & open Bm7 until your barres feel solid.' },
    ],
    sections: [
      { id: 'verse-riff', name: 'Verse Arpeggio (Am → Fadd9)', goal: 'Clean open-string sustain & steady alternate picking', targetBpm: 96, videoStartSec: 45, videoEndSec: 230, passageId: 'calif-verse' },
      { id: 'verse-lift', name: 'Verse Ending (C - G - F - Dm)', goal: 'Smooth transition from single-note picking into full chords', targetBpm: 96, videoStartSec: 240, videoEndSec: 340 },
      { id: 'chorus-drive', name: 'Chorus (C - G - Dm - Am)', goal: 'Energetic strumming & crisp drop back into verse riff', targetBpm: 96, videoStartSec: 350, videoEndSec: 450 },
      { id: 'bridge-barres', name: 'Bridge Barre Step-Up (F#m - Bm)', goal: 'Clean switches using Easy Voicings -> Full Barres', targetBpm: 96, videoStartSec: 460 },
    ],
  },

  {
    id: 'layla-unplugged',
    title: 'Layla (Unplugged)',
    artist: 'Eric Clapton',
    year: 1992,
    guitar: 'nylon',
    alsoWorksOn: 'strat',
    tier: 2,
    tierLabel: 'Tier 2 · Acoustic Blues',
    genre: 'Acoustic Blues Rock',
    key: 'Dm',
    bpm: 94,
    barreLevel: 'step-up',
    barreSummary: 'Intro & Chorus only need a 3-string mini-Bb (zero full barre!). Verse adds optional C#m7 step-up.',
    whyThisSong:
      'Turns your nylon-string acoustic into an MTV Unplugged stage. Teaches blues shuffle feel, snappy hammer-ons/pull-offs, and the classic Dm-Bb-C turnaround.',
    fiveMinDrill:
      'Loop the 2-bar Dm blues turnaround riff at 74 BPM with a relaxed shuffle bounce. Use the mini-Bb (x-1-3-3-3-x) so you never stumble!',
    rig: {
      toneNotes: 'Nylon strings give this acoustic blues shuffle a woody, punchy percussive thump.',
      rightHandGuide: 'Play with a relaxed medium pick OR thumb+index pinch on the nylon; swing your 8th notes ("long-short").',
      tuning: 'Standard (E A D G B E)',
    },
    videos: [
      {
        id: 'layla-justin1',
        label: 'JustinGuitar Part 1 (Riff & Shuffle)',
        instructor: 'JustinGuitar',
        videoId: 'E5eXRcrX5ME',
        focus: 'Iconic unplugged intro riff & shuffle groove',
      },
      {
        id: 'layla-justin2',
        label: 'JustinGuitar Part 2 (Verse & Full Song)',
        instructor: 'JustinGuitar',
        videoId: 'OujOCVtfUjs',
        focus: 'Verse chords, turnaround & complete play-through',
      },
    ],
    chords: [CHORDS.Dm, CHORDS.Bb, CHORDS.C, CHORDS['C#m7'], CHORDS.D, CHORDS.E, CHORDS['F#m'], CHORDS.B7, CHORDS.A],
    passages: [
      {
        id: 'layla-riff',
        title: 'Unplugged Main Blues Riff (Dm → Bb → C → Dm)',
        sectionId: 'main-riff',
        bpm: 94,
        timeSignature: [4, 4],
        keySignature: 'Dm',
        feel: 'shuffle',
        rightHandCue: 'Swung blues shuffle — strong hammer-on A-0h3 and crisp pull-off D-3p0',
        coachingTip: 'On Bb, mute high-e intentionally (x-1-3-3-3-x) — it actually sounds MORE authentic than a stiff full barre!',
        bars: [
          {
            chord: 'Dm',
            annotation: 'swung blues shuffle',
            events: [
              { duration: 0.5, notes: [{ str: 5, fret: 0, rh: 'D' }], cue: '1' },
              { duration: 0.5, notes: [{ str: 5, fret: 3, tech: 'h', finger: '3' }], cue: '&' },
              { duration: 0.5, notes: [{ str: 4, fret: 0, rh: 'D' }], cue: '2' },
              { duration: 0.5, notes: [{ str: 4, fret: 3, finger: '3', rh: 'U' }], cue: '&' },
              { duration: 0.5, notes: [{ str: 4, fret: 0, rh: 'D' }], cue: '3' },
              { duration: 0.5, notes: [{ str: 4, fret: 3, tech: 'p', finger: '3' }], cue: '&' },
              { duration: 1, notes: [{ str: 5, fret: 3, finger: '3', rh: 'D' }], cue: '4' },
            ],
          },
          {
            chord: 'Bb → C → Dm',
            annotation: 'mini-Bb triad (no full barre!)',
            events: [
              {
                duration: 1,
                notes: [
                  { str: 5, fret: 1, finger: '1', rh: 'D' },
                  { str: 4, fret: 3, finger: '2' },
                  { str: 3, fret: 3, finger: '3' },
                  { str: 2, fret: 3, finger: '4' },
                ],
                cue: '1 (Bb)',
              },
              {
                duration: 1,
                notes: [
                  { str: 5, fret: 3, finger: '3', rh: 'D' },
                  { str: 4, fret: 2, finger: '2' },
                  { str: 3, fret: 0 },
                  { str: 2, fret: 1, finger: '1' },
                ],
                cue: '2 (C)',
              },
              {
                duration: 1.5,
                notes: [
                  { str: 4, fret: 0, rh: 'D' },
                  { str: 3, fret: 2, finger: '2' },
                  { str: 2, fret: 3, finger: '3' },
                  { str: 1, fret: 1, finger: '1' },
                ],
                cue: '3 (Dm)',
              },
              { duration: 0.5, notes: [{ str: 5, fret: 0, rh: 'U' }], cue: '4&' },
            ],
          },
        ],
      },
    ],
    roadmap: [
      { label: 'Intro & Chorus ("Layla...")', bars: ['Dm riff', 'Bb - C - Dm', 'Dm riff', 'Bb - C - Dm', 'Dm riff', 'Bb - C - A7'], pattern: 'Blues shuffle riff + punchy chord stabs', tip: 'End the 4th pass on open A7 to launch smoothly into the verse.' },
      { label: 'Verse ("What will you do...")', bars: ['C#m7', 'G#7 (or E)', 'C#m7', 'C - D', 'E', 'F#m7 - B7', 'E - A'], pattern: 'Relaxed swung strum (D - D U - U D U)', tip: 'Use the Easy Open C#m7 and Thumb F#m7 until the switches feel automatic.' },
      { label: 'Chorus & Outro Turnaround', bars: ['Dm riff (x4)', 'Slow blues walkdown -> Dm9'], pattern: 'Slow down dramatically on the final bar', tip: 'A guaranteed crowd-pleaser on any nylon or acoustic guitar.' },
    ],
    sections: [
      { id: 'main-riff', name: 'Intro Blues Riff (Dm)', goal: 'Swung shuffle timing with crisp hammer-ons', targetBpm: 94, videoStartSec: 50, videoEndSec: 240, passageId: 'layla-riff' },
      { id: 'chorus-stabs', name: 'Chorus (Bb - C - Dm)', goal: 'Clean mini-Bb jump back into the pickup note', targetBpm: 94, videoStartSec: 250, videoEndSec: 410 },
      { id: 'verse-chords', name: 'Verse Chord Progression', goal: 'Navigate the key shift smoothly (C#m7 -> E -> B7)', targetBpm: 94 },
      { id: 'full-run', name: 'Full Unplugged Arrangement', goal: 'Complete Chorus -> Verse -> Chorus play-through', targetBpm: 94 },
    ],
  },

  // ======================== TIER 3: FUNK, FINGERSTYLE & BARRE BREAKTHROUGHS ========================
  {
    id: 'cant-stop',
    title: "Can't Stop",
    artist: 'Red Hot Chili Peppers',
    year: 2002,
    guitar: 'strat',
    tier: 3,
    tierLabel: 'Tier 3 · Strat Funk Pocket',
    genre: 'Funk Rock',
    key: 'Em',
    bpm: 91,
    barreLevel: 'step-up',
    barreSummary: 'Zero barres in the iconic funk riff! Chorus uses G - D - Bm - C (great Bm practice).',
    whyThisSong:
      'THE single best song to unlock Stratocaster funk rhythm. Teaches left-hand string muting so you can swing your right hand with big, confident funk strums while only ONE crisp note rings out.',
    fiveMinDrill:
      'Mute all 6 strings with your left hand and strum steady 16th notes ("1-e-&-a") at 72 BPM. Then press ONLY A-7 (E) on beat 1 while keeping the other 5 strings dead-muted!',
    rig: {
      pickupPosition: 4,
      pickupLabel: 'Pos 4 — Neck + Middle (Crisp Funk Quack)',
      toneNotes: 'Bright clean Fender amp, slight compression, light treble boost. Zero fuzz — percussive snap is everything.',
      rightHandGuide: 'Keep your right wrist swinging continuously in 16th notes; left-hand fingers do the muting work.',
      tuning: 'Standard (E A D G B E)',
    },
    videos: [
      {
        id: 'cs-marty',
        label: 'Marty Music Can\'t Stop Lesson',
        instructor: 'Marty Music',
        videoId: '4fqm5OuONaE',
        focus: 'Funk muting technique, main riff & chorus',
      },
      {
        id: 'cs-justin',
        label: 'JustinGuitar Detailed Breakdown',
        instructor: 'JustinGuitar',
        videoId: 'lehYdIRLBic',
        focus: 'Slow left-hand muting mechanics & groove',
      },
    ],
    chords: [CHORDS.Em, CHORDS.G_open, CHORDS.D, CHORDS.Bm, CHORDS.C],
    passages: [
      {
        id: 'cs-funk-riff',
        title: 'Main Strat Funk Riff (Left-Hand Muted Groove)',
        sectionId: 'funk-riff',
        bpm: 91,
        timeSignature: [4, 4],
        keySignature: 'Em',
        feel: 'funk16',
        rightHandCue: 'Keep strum hand moving down-up; "x" = muted percussive scratch!',
        coachingTip: 'Only the bass root changes across all 4 bars (A-7 -> A-5 -> E-7 -> E-8). The top answer (G-7 -> G-9) stays IDENTICAL!',
        bars: [
          {
            chord: 'Em',
            annotation: 'root on A-7 (E)',
            events: [
              { duration: 0.5, notes: [{ str: 5, fret: 7, finger: '1', rh: 'D' }], cue: '1' },
              { duration: 0.25, notes: [{ str: 4, fret: 'x', rh: 'U' }], cue: 'a' },
              { duration: 0.25, notes: [{ str: 3, fret: 7, finger: '1', rh: 'D' }], cue: '2' },
              { duration: 0.5, notes: [{ str: 3, fret: 9, finger: '3', rh: 'U' }], cue: '&' },
              { duration: 0.5, notes: [{ str: 5, fret: 7, finger: '1', rh: 'D' }], cue: '3' },
              { duration: 0.5, notes: [{ str: 4, fret: 'x', rh: 'U' }], cue: '&' },
              { duration: 0.5, notes: [{ str: 3, fret: 7, finger: '1', rh: 'D' }], cue: '4' },
              { duration: 1, notes: [{ str: 3, fret: 9, finger: '3', rh: 'U' }], cue: '&' },
            ],
          },
          {
            chord: 'D',
            annotation: 'root drops to A-5 (D)',
            events: [
              { duration: 0.5, notes: [{ str: 5, fret: 5, finger: '1', rh: 'D' }], cue: '1' },
              { duration: 0.25, notes: [{ str: 4, fret: 'x', rh: 'U' }], cue: 'a' },
              { duration: 0.25, notes: [{ str: 3, fret: 7, finger: '2', rh: 'D' }], cue: '2' },
              { duration: 0.5, notes: [{ str: 3, fret: 9, finger: '4', rh: 'U' }], cue: '&' },
              { duration: 0.5, notes: [{ str: 5, fret: 5, finger: '1', rh: 'D' }], cue: '3' },
              { duration: 0.5, notes: [{ str: 4, fret: 'x', rh: 'U' }], cue: '&' },
              { duration: 0.5, notes: [{ str: 3, fret: 7, finger: '2', rh: 'D' }], cue: '4' },
              { duration: 1, notes: [{ str: 3, fret: 9, finger: '4', rh: 'U' }], cue: '&' },
            ],
          },
          {
            chord: 'Bm',
            annotation: 'root hops to E-7 (B)',
            events: [
              { duration: 0.5, notes: [{ str: 6, fret: 7, finger: '1', rh: 'D' }], cue: '1' },
              { duration: 0.25, notes: [{ str: 5, fret: 'x', rh: 'U' }], cue: 'a' },
              { duration: 0.25, notes: [{ str: 3, fret: 7, finger: '1', rh: 'D' }], cue: '2' },
              { duration: 0.5, notes: [{ str: 3, fret: 9, finger: '3', rh: 'U' }], cue: '&' },
              { duration: 0.5, notes: [{ str: 6, fret: 7, finger: '1', rh: 'D' }], cue: '3' },
              { duration: 0.5, notes: [{ str: 5, fret: 'x', rh: 'U' }], cue: '&' },
              { duration: 0.5, notes: [{ str: 3, fret: 7, finger: '1', rh: 'D' }], cue: '4' },
              { duration: 1, notes: [{ str: 3, fret: 9, finger: '3', rh: 'U' }], cue: '&' },
            ],
          },
          {
            chord: 'C',
            annotation: 'root slides up to E-8 (C) + turnaround',
            events: [
              { duration: 0.5, notes: [{ str: 6, fret: 8, finger: '2', rh: 'D' }], cue: '1' },
              { duration: 0.25, notes: [{ str: 5, fret: 'x', rh: 'U' }], cue: 'a' },
              { duration: 0.25, notes: [{ str: 3, fret: 7, finger: '1', rh: 'D' }], cue: '2' },
              { duration: 0.5, notes: [{ str: 3, fret: 9, finger: '3', rh: 'U' }], cue: '&' },
              { duration: 0.5, notes: [{ str: 3, fret: 7, finger: '1', rh: 'D' }], cue: '3' },
              { duration: 0.5, notes: [{ str: 3, fret: 9, tech: 'h', finger: '3' }], cue: '&' },
              { duration: 0.5, notes: [{ str: 3, fret: 7, tech: 'p', finger: '1' }], cue: '4' },
              { duration: 1, notes: [{ str: 4, fret: 9, finger: '3', rh: 'D' }], cue: '&' },
            ],
          },
        ],
      },
    ],
    roadmap: [
      { label: 'Intro Build & Main Riff', bars: ['Em (riff)', 'D (riff)', 'Bm (riff)', 'C (riff)'], pattern: '16th-note percussive funk muting', tip: 'Master this cleanly at 70 BPM first — speed comes effortlessly once the muting is quiet.' },
      { label: 'Chorus ("Wait a minute I\'m passing out")', bars: ['G', 'D', 'Bm', 'C', 'G', 'D', 'Bm', 'C'], pattern: 'Big energetic Strat strumming', tip: 'Great safe arena to test your Bm barre (or toggle Bm7 easy voicing).' },
      { label: 'Bridge & Outro', bars: ['Em7 -> D -> Bm -> C (triad arpeggios)'], pattern: 'Clean funky upstroke stabs', tip: 'Even just nailing Main Riff + Chorus makes this an electrifying jam!' },
    ],
    sections: [
      { id: 'funk-riff', name: 'Main Funk Riff (Left-Hand Muting)', goal: 'Clean single notes with crisp percussive "chucks"', targetBpm: 91, videoStartSec: 40, videoEndSec: 260, passageId: 'cs-funk-riff' },
      { id: 'chorus-chords', name: 'Chorus (G - D - Bm - C)', goal: 'Seamless switch from funk riff into big open chorus', targetBpm: 91, videoStartSec: 270, videoEndSec: 410 },
      { id: 'full-run', name: 'Full Funk Pocket Run', goal: 'Lock in at 88–91 BPM with zero stray open string noise', targetBpm: 91 },
    ],
  },

  {
    id: 'tears-in-heaven',
    title: 'Tears in Heaven',
    artist: 'Eric Clapton',
    year: 1992,
    guitar: 'nylon',
    tier: 3,
    tierLabel: 'Tier 3 · Nylon Classic',
    genre: 'Acoustic Fingerstyle',
    key: 'A',
    bpm: 80,
    barreLevel: 'step-up',
    barreSummary: 'Intro & Verse use thumb-bass + 2 fingers (zero full barres!). Bridge introduces C#m7/Bm gently.',
    whyThisSong:
      'Written and recorded by Clapton specifically on a nylon-string classical guitar! One of the most rewarding fingerstyle pieces ever written, broken into gentle 2-bar phrases.',
    fiveMinDrill:
      'Loop just Bars 1–2 (A -> E/G# -> F#m7 -> E) at 64 BPM using p on the low bass and i+m plucking G & B strings together.',
    rig: {
      toneNotes: 'Classic cedar/spruce nylon magic. Pluck gently with warm flesh or neatly filed nails near the bridge edge of the soundhole.',
      rightHandGuide: 'Thumb (p) walks the descending bassline (A -> G# -> F# -> E) while i & m play the sweet inner harmony.',
      tuning: 'Standard (E A D G B E)',
    },
    videos: [
      {
        id: 'tih-marty',
        label: 'Marty Music Fingerstyle Lesson',
        instructor: 'Marty Music',
        videoId: 'iS9kWyI1dxw',
        focus: 'Complete nylon-string intro, verse & bridge',
      },
      {
        id: 'tih-justin',
        label: 'JustinGuitar Part 1of2',
        instructor: 'JustinGuitar',
        videoId: '9yC8W_DGwcU',
        focus: 'Authentic Clapton left-hand fingerings & right-hand pattern',
      },
    ],
    chords: [CHORDS.A, CHORDS['E/G#'], CHORDS['F#m'], CHORDS.E, CHORDS['D/F#'], CHORDS.E7sus4, CHORDS['C#m7'], CHORDS.Bm],
    passages: [
      {
        id: 'tih-intro',
        title: 'Nylon Fingerstyle Intro (A → E/G# → F#m7 → D/F# → E)',
        sectionId: 'intro-fingerstyle',
        bpm: 80,
        timeSignature: [4, 4],
        keySignature: 'A',
        feel: 'straight',
        rightHandCue: 'p on bass -> i+m pinch G & B strings together',
        coachingTip: 'Notice how you NEVER need a full barre in the intro: fret low E-2 with your thumb (or index) and let the top strings sing!',
        bars: [
          {
            chord: 'A → E/G#',
            annotation: 'classic E-0h2 bass pickup',
            events: [
              { duration: 0.5, notes: [{ str: 6, fret: 0, rh: 'p' }], cue: '1' },
              { duration: 0.5, notes: [{ str: 6, fret: 2, tech: 'h', finger: '1' }], cue: '&' },
              {
                duration: 0.5,
                notes: [
                  { str: 5, fret: 0, rh: 'p' },
                  { str: 3, fret: 2, finger: '1', rh: 'i' },
                  { str: 2, fret: 2, finger: '2', rh: 'm' },
                ],
                cue: '2',
              },
              { duration: 0.5, notes: [{ str: 3, fret: 2, finger: '1', rh: 'i' }], cue: '&' },
              {
                duration: 1,
                notes: [
                  { str: 6, fret: 4, finger: '2', rh: 'p' },
                  { str: 3, fret: 4, finger: '3', rh: 'i' },
                  { str: 2, fret: 5, finger: '4', rh: 'm' },
                ],
                cue: '3 (E/G#)',
              },
              { duration: 1, notes: [{ str: 2, fret: 5, finger: '4', rh: 'm' }], cue: '4' },
            ],
          },
          {
            chord: 'F#m7 → E',
            annotation: 'mini cluster at fret 2',
            events: [
              {
                duration: 1,
                notes: [
                  { str: 6, fret: 2, finger: '1', rh: 'p' },
                  { str: 3, fret: 2, finger: '2', rh: 'i' },
                  { str: 2, fret: 2, finger: '3', rh: 'm' },
                ],
                cue: '1 (F#m7)',
              },
              { duration: 0.5, notes: [{ str: 3, fret: 2, finger: '2', rh: 'i' }], cue: '2' },
              { duration: 0.5, notes: [{ str: 2, fret: 2, finger: '3', rh: 'm' }], cue: '&' },
              {
                duration: 1,
                notes: [
                  { str: 6, fret: 0, rh: 'p' },
                  { str: 3, fret: 1, finger: '1', rh: 'i' },
                  { str: 2, fret: 0, rh: 'm' },
                ],
                cue: '3 (E)',
              },
              { duration: 1, notes: [{ str: 3, fret: 1, finger: '1', rh: 'i' }], cue: '4' },
            ],
          },
          {
            chord: 'D/F# → E7sus4',
            annotation: 'descending resolution',
            events: [
              {
                duration: 1,
                notes: [
                  { str: 6, fret: 2, finger: '1', rh: 'p' },
                  { str: 3, fret: 2, finger: '2', rh: 'i' },
                  { str: 2, fret: 3, finger: '3', rh: 'm' },
                ],
                cue: '1 (D/F#)',
              },
              { duration: 1, notes: [{ str: 1, fret: 2, finger: '4', rh: 'a' }], cue: '2' },
              {
                duration: 1,
                notes: [
                  { str: 6, fret: 0, rh: 'p' },
                  { str: 3, fret: 2, finger: '2', rh: 'i' },
                  { str: 2, fret: 3, finger: '3', rh: 'm' },
                ],
                cue: '3 (Esus)',
              },
              {
                duration: 1,
                notes: [
                  { str: 3, fret: 1, finger: '1', rh: 'i' },
                  { str: 2, fret: 0, rh: 'm' },
                ],
                cue: '4 (E)',
              },
            ],
          },
          {
            chord: 'A',
            annotation: 'sweet home resolution',
            events: [
              {
                duration: 2,
                notes: [
                  { str: 5, fret: 0, rh: 'p' },
                  { str: 4, fret: 2, finger: '1', rh: 'i' },
                  { str: 3, fret: 2, finger: '2', rh: 'm' },
                  { str: 2, fret: 2, finger: '3', rh: 'a' },
                ],
                cue: '1-2',
              },
              { duration: 1, notes: [{ str: 2, fret: 3, tech: 'h', finger: '4', rh: 'm' }], cue: '3' },
              { duration: 1, notes: [{ str: 2, fret: 2, tech: 'p', finger: '3' }], cue: '4' },
            ],
          },
        ],
      },
    ],
    roadmap: [
      { label: 'Intro & Verse ("Would you know my name...")', bars: ['A - E/G#', 'F#m7 - A/E', 'D/F# - E7sus4', 'A'], pattern: 'p-i-m descending bass fingerstyle', tip: 'Smoothly connect each bass note: A -> G# -> F# -> E -> F# -> E -> A.' },
      { label: 'Pre-Chorus ("I must be strong...")', bars: ['F#m', 'C#m/E', 'Em6', 'F#7', 'Bm', 'E7sus4 - E'], pattern: 'Gentle thumb + 3-finger arpeggio', tip: 'Use the Easy Voicings toggle on F#m and Bm while memorizing the chord map.' },
      { label: 'Bridge ("Time can bring you down...")', bars: ['C - G/B', 'Am', 'D/F# - G', 'C - G/B', 'Am', 'D/F# - G - E'], pattern: 'Warm open acoustic arpeggio lift', tip: 'The bridge modulates briefly to G major — all comfy open chords!' },
    ],
    sections: [
      { id: 'intro-fingerstyle', name: 'Intro & Verse (Descending Bass)', goal: 'Flowing p-i-m plucking at 72–80 BPM', targetBpm: 80, videoStartSec: 45, videoEndSec: 260, passageId: 'tih-intro' },
      { id: 'pre-chorus', name: 'Pre-Chorus ("I must be strong")', goal: 'Clean transition through F#m -> Bm -> E', targetBpm: 80, videoStartSec: 270, videoEndSec: 430 },
      { id: 'bridge-g', name: 'Bridge (C - G/B - Am - D/F#)', goal: 'Smooth dynamic contrast & return to key of A', targetBpm: 80, videoStartSec: 440 },
      { id: 'full-run', name: 'Full Nylon-String Performance', goal: 'Play complete song smoothly start to finish', targetBpm: 80 },
    ],
  },

  {
    id: 'sultans-of-swing',
    title: 'Sultans of Swing',
    artist: 'Dire Straits',
    year: 1978,
    guitar: 'strat',
    tier: 3,
    tierLabel: 'Tier 3 · Barre Graduation & Strat Quack',
    genre: 'Classic Rock',
    key: 'Dm',
    bpm: 148,
    barreLevel: 'full',
    barreSummary: 'THE barre graduation song (Dm - C - Bb - A7 - F) — PLUS authentic Knopfler 3-string triads so you can play it today!',
    whyThisSong:
      'Every Strat owner dreams of nailing that Position-2 Mark Knopfler "quack". Better yet, Knopfler plays with his FINGERS — bridging your nylon fingerpicking right onto your Strat!',
    fiveMinDrill:
      'Put your Strat in Position 2 (Bridge+Middle), drop the pick, and pluck the 4-bar Dm -> C -> Bb -> A7 triad groove at 112 BPM with thumb + index + middle.',
    rig: {
      pickupPosition: 2,
      pickupLabel: 'Pos 2 — Bridge + Middle ("Knopfler Quack")',
      toneNotes: 'Crystal-clean Fender/Roland amp, hint of compression + bright spring reverb. Play with bare fingers (no pick!) for authentic snap.',
      rightHandGuide: 'Clawhammer-style Strat fingerpicking: thumb snaps bass/D string, index & middle pop G & B strings cleanly.',
      tuning: 'Standard (E A D G B E)',
    },
    videos: [
      {
        id: 'sos-justin1',
        label: 'JustinGuitar #1of4 (Rhythm & Chords)',
        instructor: 'JustinGuitar',
        videoId: 'HBNwBoOe8aY',
        focus: 'Dm-C-Bb-A7 rhythm, Knopfler fingerstyle & chord grips',
      },
      {
        id: 'sos-justin4',
        label: 'JustinGuitar #4of4 (Iconic Solos)',
        instructor: 'JustinGuitar',
        videoId: 'csupfy1LvZ4',
        focus: 'Bonus goal: signature Knopfler fills & outro arpeggios',
      },
    ],
    chords: [CHORDS['Dm_bar'], CHORDS['C_bar'], CHORDS.Bb, CHORDS.A7, CHORDS.F, CHORDS.C, CHORDS.Dm],
    passages: [
      {
        id: 'sos-groove',
        title: 'Verse Triad Groove & Signature Knopfler Fill (Dm → C → Bb → A7)',
        sectionId: 'verse-groove',
        bpm: 136,
        timeSignature: [4, 4],
        keySignature: 'Dm',
        feel: 'straight',
        rightHandCue: 'No pick! Thumb (p) + Index (i) + Middle (m) crisp Strat snap',
        coachingTip: 'Toggle "Easy Voicings" to use 3-string Knopfler triads first — they sound 100% authentic AND warm up your hand for full barres.',
        bars: [
          {
            chord: 'Dm',
            annotation: '5th-fret Knopfler triad',
            events: [
              {
                duration: 1,
                notes: [
                  { str: 4, fret: 7, finger: '3', rh: 'p' },
                  { str: 3, fret: 7, finger: '4', rh: 'i' },
                  { str: 2, fret: 6, finger: '2', rh: 'm' },
                ],
                cue: '1',
              },
              { duration: 0.5, notes: [{ str: 3, fret: 7, finger: '4', rh: 'i' }], cue: '2' },
              {
                duration: 0.5,
                notes: [
                  { str: 3, fret: 7, finger: '4', rh: 'i' },
                  { str: 2, fret: 6, finger: '2', rh: 'm' },
                ],
                cue: '&',
              },
              { duration: 1, notes: [], cue: '3' },
              {
                duration: 1,
                notes: [
                  { str: 4, fret: 7, finger: '3', rh: 'p' },
                  { str: 3, fret: 7, finger: '4', rh: 'i' },
                  { str: 2, fret: 6, finger: '2', rh: 'm' },
                ],
                cue: '4',
              },
            ],
          },
          {
            chord: 'C',
            annotation: 'slide cleanly to 5th-fret C triad',
            events: [
              {
                duration: 1,
                notes: [
                  { str: 4, fret: 5, finger: '1', rh: 'p' },
                  { str: 3, fret: 5, finger: '2', rh: 'i' },
                  { str: 2, fret: 5, finger: '3', rh: 'm' },
                ],
                cue: '1',
              },
              { duration: 1, notes: [], cue: '2' },
              {
                duration: 1,
                notes: [
                  { str: 4, fret: 5, finger: '1', rh: 'p' },
                  { str: 3, fret: 5, finger: '2', rh: 'i' },
                  { str: 2, fret: 5, finger: '3', rh: 'm' },
                ],
                cue: '3',
              },
              { duration: 1, notes: [{ str: 3, fret: 5, finger: '2', rh: 'i' }], cue: '4' },
            ],
          },
          {
            chord: 'Bb',
            annotation: 'slide down 2 frets to Bb',
            events: [
              {
                duration: 1,
                notes: [
                  { str: 4, fret: 3, finger: '1', rh: 'p' },
                  { str: 3, fret: 3, finger: '2', rh: 'i' },
                  { str: 2, fret: 3, finger: '3', rh: 'm' },
                ],
                cue: '1',
              },
              { duration: 1, notes: [], cue: '2' },
              {
                duration: 1,
                notes: [
                  { str: 4, fret: 3, finger: '1', rh: 'p' },
                  { str: 3, fret: 3, finger: '2', rh: 'i' },
                  { str: 2, fret: 3, finger: '3', rh: 'm' },
                ],
                cue: '3',
              },
              { duration: 1, notes: [{ str: 3, fret: 3, finger: '2', rh: 'i' }], cue: '4' },
            ],
          },
          {
            chord: 'A7 → Dm Fill',
            annotation: 'signature Knopfler lick!',
            events: [
              {
                duration: 1,
                notes: [
                  { str: 5, fret: 0, rh: 'p' },
                  { str: 4, fret: 2, finger: '2', rh: 'i' },
                  { str: 2, fret: 2, finger: '3', rh: 'm' },
                ],
                cue: '1 (A7)',
              },
              { duration: 0.5, notes: [{ str: 3, fret: 7, finger: '2', rh: 'i' }], cue: '2' },
              { duration: 0.5, notes: [{ str: 2, fret: 6, finger: '1', rh: 'm' }], cue: '&' },
              { duration: 0.5, notes: [{ str: 2, fret: 8, finger: '3', rh: 'm' }], cue: '3' },
              { duration: 0.5, notes: [{ str: 1, fret: 5, finger: '1', rh: 'a' }], cue: '&' },
              { duration: 0.5, notes: [{ str: 2, fret: 6, finger: '2', rh: 'm' }], cue: '4' },
              { duration: 0.5, notes: [{ str: 3, fret: 7, finger: '3', rh: 'i' }], cue: '&' },
            ],
          },
        ],
      },
    ],
    roadmap: [
      { label: 'Verse ("You get a shiver in the dark...")', bars: ['Dm', 'C', 'Bb', 'A7', 'Dm', 'C', 'Bb', 'A7'], pattern: 'Snappy fingerpicked Position-2 Strat stabs', tip: 'Notice how Dm -> C -> Bb walks right down the neck (frets 5 -> 3 -> 1)!' },
      { label: 'Pre-Chorus & Chorus ("We are the Sultans...")', bars: ['F', 'C', 'Bb', 'Dm', 'Bb', 'C', 'Dm', 'Bb - C'], pattern: 'Driving 8th-note groove with crisp dead-note accents', tip: 'Great workout switching cleanly between F, C, and Bb!' },
      { label: 'Signature Fills & Solo 1', bars: ['D minor pentatonic (10th fret) + Dm triad snaps'], pattern: 'Call-and-response between vocal lines and 1-bar licks', tip: 'Learn just 2 fills first — they instantly make listeners recognize the song.' },
    ],
    sections: [
      { id: 'verse-groove', name: 'Verse (Dm - C - Bb - A7)', goal: 'Clean Position-2 fingerpicked triads -> full barres', targetBpm: 148, videoStartSec: 45, videoEndSec: 260, passageId: 'sos-groove' },
      { id: 'chorus-barres', name: 'Chorus (F - C - Bb - Dm)', goal: 'Smooth F -> C -> Bb switches without stalling', targetBpm: 148, videoStartSec: 270, videoEndSec: 440 },
      { id: 'first-fill', name: 'Knopfler First Vocal Fills', goal: 'Snappy fingerpicked D minor triad fills between lyrics', targetBpm: 148 },
      { id: 'full-run', name: 'Full Rhythm + Fills Play-Through', goal: 'Lock into the upbeat Dire Straits groove from start to finish', targetBpm: 148 },
    ],
  },

  // ======================== TIER 4: BOSS LEVEL MILESTONE ========================
  {
    id: 'little-wing',
    title: 'Little Wing (Intro & Chord Melody)',
    artist: 'Jimi Hendrix',
    year: 1967,
    guitar: 'strat',
    tier: 4,
    tierLabel: 'Tier 4 · Strat Boss Goal',
    genre: 'Blues / Soul Rock',
    key: 'Em',
    bpm: 70,
    barreLevel: 'step-up',
    barreSummary: 'Uses Hendrix thumb-over grips instead of stiff barres — broken into 2-bar LEGO chunks!',
    whyThisSong:
      'The ultimate reason to own a Stratocaster. Instead of seeming impossible, we chop the legendary 10-bar intro into bite-sized 2-bar chunks you can accumulate 5 minutes at a time.',
    fiveMinDrill:
      'Just master Bar 2 (G Hendrix Thumb) today: thumb on E-3, index mini-barre on B-3/e-3, middle G-4, ring D-5 — then hammer your pinky onto B-5!',
    rig: {
      pickupPosition: 5,
      pickupLabel: 'Pos 5 — Neck Pickup (Liquid Strat Glass)',
      toneNotes: 'Classic Strat Neck pickup, clean tube warmth just on the edge of breakup + subtle rotary/spring reverb. (Album is Eb tuning, plays identically in Standard E!)',
      rightHandGuide: 'Gentle, lyrical pick dynamics — let thumb-fretted bass notes ring underneath every hammer-on melody.',
      tuning: 'Standard E (or Eb Half-Step Down for album pitch)',
    },
    videos: [
      {
        id: 'lw-justin1',
        label: 'JustinGuitar Little Wing #1of3',
        instructor: 'JustinGuitar',
        videoId: 'EGXwik5wnb0',
        focus: 'Bar-by-bar breakdown of the iconic Strat chord-melody intro',
      },
    ],
    chords: [CHORDS.Em, CHORDS['G_hendrix'], CHORDS['Am_hendrix'], CHORDS.Bm, CHORDS.Bb, CHORDS.C, CHORDS.F, CHORDS.D],
    passages: [
      {
        id: 'lw-intro',
        title: 'Opening 4 Bars (Em → G Thumb → Am Thumb → Em)',
        sectionId: 'bars-1-4',
        bpm: 68,
        timeSignature: [4, 4],
        keySignature: 'Em',
        feel: 'straight',
        rightHandCue: 'Rake gently -> let every double-stop hammer-on ring like bells',
        coachingTip: 'Practice just ONE bar per 5-minute session! Nail Bar 2 (G thumb-over) before moving to Bar 3 (Am thumb-over).',
        bars: [
          {
            chord: 'Em',
            annotation: '12th-fret shimmer -> open E',
            events: [
              { duration: 0.5, notes: [{ str: 6, fret: 'x', rh: 'D' }], cue: '1' },
              { duration: 0.5, notes: [{ str: 6, fret: 0, rh: 'D' }], cue: '&' },
              {
                duration: 0.5,
                notes: [
                  { str: 4, fret: 12, finger: '1', rh: 'D' },
                  { str: 3, fret: 12, finger: '1' },
                ],
                cue: '2',
              },
              {
                duration: 0.5,
                notes: [
                  { str: 4, fret: 14, tech: '/', finger: '3' },
                  { str: 3, fret: 14, tech: '/', finger: '3' },
                ],
                cue: '&',
              },
              { duration: 0.5, notes: [{ str: 3, fret: 12, finger: '1', rh: 'U' }], cue: '3' },
              { duration: 0.5, notes: [{ str: 4, fret: 14, finger: '3', rh: 'D' }], cue: '&' },
              { duration: 0.5, notes: [{ str: 4, fret: 12, tech: 'p', finger: '1' }], cue: '4' },
              { duration: 0.5, notes: [{ str: 5, fret: 14, finger: '3', rh: 'D' }], cue: '&' },
            ],
          },
          {
            chord: 'G (Thumb)',
            annotation: 'thumb E-3 + pinky hammer B-3h5',
            events: [
              { duration: 0.5, notes: [{ str: 6, fret: 3, finger: 'T', rh: 'D' }], cue: '1' },
              {
                duration: 0.5,
                notes: [
                  { str: 4, fret: 5, finger: '3', rh: 'D' },
                  { str: 3, fret: 4, finger: '2' },
                  { str: 2, fret: 3, finger: '1' },
                ],
                cue: '&',
              },
              {
                duration: 0.5,
                notes: [
                  { str: 3, fret: 4, finger: '2', rh: 'U' },
                  { str: 2, fret: 5, tech: 'h', finger: '4' },
                ],
                cue: '2',
              },
              { duration: 0.5, notes: [{ str: 2, fret: 3, tech: 'p', finger: '1' }], cue: '&' },
              { duration: 1, notes: [{ str: 4, fret: 5, finger: '3', rh: 'D' }], cue: '3' },
              {
                duration: 1,
                notes: [
                  { str: 3, fret: 4, finger: '2', rh: 'U' },
                  { str: 2, fret: 3, finger: '1' },
                ],
                cue: '4',
              },
            ],
          },
          {
            chord: 'Am (Thumb)',
            annotation: 'thumb E-5 + mini-barre G-B-e',
            events: [
              { duration: 0.5, notes: [{ str: 6, fret: 5, finger: 'T', rh: 'D' }], cue: '1' },
              {
                duration: 0.5,
                notes: [
                  { str: 4, fret: 7, finger: '3', rh: 'D' },
                  { str: 3, fret: 5, finger: '1' },
                  { str: 2, fret: 5, finger: '1' },
                ],
                cue: '&',
              },
              { duration: 0.5, notes: [{ str: 2, fret: 8, tech: 'h', finger: '4' }], cue: '2' },
              { duration: 0.5, notes: [{ str: 2, fret: 5, tech: 'p', finger: '1' }], cue: '&' },
              { duration: 0.5, notes: [{ str: 3, fret: 5, finger: '1', rh: 'D' }], cue: '3' },
              { duration: 0.5, notes: [{ str: 3, fret: 7, tech: 'h', finger: '3' }], cue: '&' },
              { duration: 1, notes: [{ str: 4, fret: 7, finger: '3', rh: 'D' }], cue: '4' },
            ],
          },
          {
            chord: 'Em7',
            annotation: 'double-stop slide into Em',
            events: [
              { duration: 0.5, notes: [{ str: 6, fret: 0, rh: 'D' }], cue: '1' },
              {
                duration: 0.5,
                notes: [
                  { str: 3, fret: 7, finger: '1', rh: 'D' },
                  { str: 2, fret: 8, finger: '2' },
                ],
                cue: '&',
              },
              {
                duration: 1,
                notes: [
                  { str: 3, fret: 9, tech: '/', finger: '1' },
                  { str: 2, fret: 10, tech: '/', finger: '2' },
                ],
                cue: '2',
              },
              { duration: 1, notes: [{ str: 3, fret: 7, finger: '1', rh: 'U' }], cue: '3' },
              { duration: 1, notes: [{ str: 4, fret: 9, tech: '~', finger: '3', rh: 'D' }], cue: '4' },
            ],
          },
        ],
      },
    ],
    roadmap: [
      { label: 'Bars 1–4', bars: ['Em', 'G (thumb)', 'Am (thumb)', 'Em7'], pattern: 'Bass note + bell-like hammer-on embellishments', tip: 'These 4 bars alone will make any guitarist smile.' },
      { label: 'Bars 5–8', bars: ['Bm (thumb)', 'Bb (2 beats) | Am (2 beats)', 'C', 'G'], pattern: 'Chromatic slide down Bm -> Bb -> Am', tip: 'Keep the exact same thumb-over shape sliding frets 7 -> 6 -> 5!' },
      { label: 'Bars 9–10 (Resolution)', bars: ['F (thumb)', 'C (2 beats) | D (2 beats)'], pattern: 'Lifting double-stops into sparkling D major', tip: 'Once you glue all 10 bars together, you officially left "noob" status behind!' },
    ],
    sections: [
      { id: 'bars-1-4', name: 'Bars 1–4 (Em → G → Am → Em)', goal: 'Clean thumb-over G & Am with ringing hammer-ons', targetBpm: 70, videoStartSec: 45, videoEndSec: 320, passageId: 'lw-intro' },
      { id: 'bars-5-8', name: 'Bars 5–8 (Bm → Bb → Am → C → G)', goal: 'Smooth chromatic thumb slide down frets 7-6-5', targetBpm: 70, videoStartSec: 330 },
      { id: 'bars-9-10', name: 'Bars 9–10 (F → C → D)', goal: 'Clean F thumb-over embellishments & soaring resolve', targetBpm: 70 },
      { id: 'full-run', name: 'Complete 10-Bar Little Wing Intro', goal: 'Play the entire masterpiece expressively from memory', targetBpm: 70 },
    ],
  },
];
