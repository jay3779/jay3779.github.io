/**
 * Interactive "Anatomy of a Brush-Off" Specimen Data
 * Maps standard regulatory complaint-closure boilerplate onto Neel Burton's
 * The Psychology of Triviality (Psychology Today, Ataraxia, Dec 2026).
 */

const BURTON_SOURCE = {
  author: 'Neel Burton, M.A., M.D.',
  title: 'The Psychology of Triviality',
  subtitle: 'How to get away with insolence.',
  publication: 'Psychology Today (Ataraxia)',
  date: 'December 2026',
  url: 'https://www.psychologytoday.com/us/blog/ataraxia/202611/the-psychology-of-triviality',
};

const SPECIMEN_LENSES = [
  {
    id: 'priority-inversion',
    label: 'Priority inversion',
    burtonSection: 'Lady Bracknell & signs of triviality',
    quotedPhrase:
      'While we note your concerns regarding statutory non-compliance, your correspondence exceeded our preferred three-page guidance and adopted an unduly insistent tone; accordingly, this file is now closed.',
    mechanism:
      'Treats formatting and tone with high Victorian solemnity while treating a substantive statutory duty as an incidental trifle—mirroring Lady Bracknell diagnosing "signs of triviality" to defend hollow institutional status.',
    counterMove:
      'Refuse the tone argument completely. Reply in six numbered sentences pairing the exact statutory duty, the dated primary exhibit, and the single unanswered question.',
  },
  {
    id: 'uncomfortable-laugh',
    label: 'The uncomfortable laugh',
    burtonSection: 'The Uncomfortable Laugh & fruit-juice deflection',
    quotedPhrase:
      'Thank you for taking the time to share your perspective. We take all feedback seriously and have shared your comments internally for learning, though we will not be taking regulatory action.',
    mechanism:
      'Polite institutional deflection: neither an explicit refusal to engage nor an actual investigation. Like Burton\'s supermarket friend turning half away to inspect fruit juice, it forces polite closure while denying the complainant a clean target to challenge.',
    counterMove:
      'Treat "shared for learning" as a non-decision on the record. Ask one bounded public-law question: which specific decision-maker reviewed the dated exhibit and under what statutory threshold was inquiry declined?',
  },
  {
    id: 'delayed-sting',
    label: 'The delayed sting',
    burtonSection: 'The Delayed Sting & Wilde\'s backlash',
    quotedPhrase:
      'Following your repeated follow-up inquiries regarding our earlier closure, we are placing your account under our Unreasonable Complainant Behaviour policy with restricted single-point contact.',
    mechanism:
      'Mirrors the backlash that destroyed Oscar Wilde once he became vulnerable: polite pre-escalation tolerance flips abruptly into punitive labelling the moment the complainant persists without institutional backing.',
    counterMove:
      'Keep every follow-up strictly tied to new dated facts or an explicit statutory review path. Never supply rhetorical sarcasm that a gatekeeper can repackage as misconduct.',
  },
  {
    id: 'vulnerability-stop-rule',
    label: 'Vulnerability stop-rule',
    burtonSection: 'The Art of Insolence — capacity to cope',
    quotedPhrase:
      'Although you have supplied medical evidence of acute distress, our standard automated triage timelines apply equally to all service users and cannot be varied at initial assessment.',
    mechanism:
      'Violates Burton\'s explicit ethical stop-rule: casual dismissal that passes as routine bureaucracy becomes cruelty when directed at someone genuinely distressed or without the capacity to absorb procedural ambush.',
    counterMove:
      'Anchor every adjustment request in concrete functional impact on the record—written notice windows, single consolidated correspondence threads, and explicit statutory equality duties rather than appeals to sympathy.',
  },
];

module.exports = {
  BURTON_SOURCE,
  SPECIMEN_LENSES,
};
