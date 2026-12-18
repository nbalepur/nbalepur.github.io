import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useFilter } from '../contexts/FilterContext';
import papersJsonl from '../data/papers.jsonl?raw';
import { parsePapersJsonl, shortPaperLabel } from '../utils/papers';

const papersByLabel = new Map(
  parsePapersJsonl(papersJsonl).map((paper) => [shortPaperLabel(paper.title), paper])
);

function PublicationSummary({ parts }) {
  return parts.map((part) => {
    if (typeof part === 'string') return part;
    const [label, text = label] = part;
    const paper = papersByLabel.get(label);
    const links = paper?.links;
    const href = links?.pdf || links?.url || links?.poster;
    if (!href) return text;
    return (
      <a
        key={label}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        title={paper.title}
        aria-label={`${text}: ${paper.title}`}
        className="text-maroon-600 dark:text-maroon-400 hover:underline"
      >
        {text}
      </a>
    );
  });
}

function AwesomeStudentMentees({ title }) {
  const { filterByAuthor } = useFilter();

  const handleAuthorClick = (authorName, e) => {
    e.preventDefault();
    filterByAuthor(authorName);
  };

  const students = [
    {
      name: 'Michael Xie',
      displayName: 'Michael Xie',
      degree: ['M.S. UMD', 'Ph.D. JHU'],
      period: '2025–2026',
      research: 'Personalized LLMs for Education, LLM Evaluation',
      publications: [['BenchMarker', 'One paper'], ' at ACL 2026; one paper in preparation'],
      link: 'https://www.linkedin.com/in/michael-xie-29139b220/'
    },
    {
      name: 'Jane Oh',
      displayName: 'Jane Oh',
      degree: 'B.S. UMD',
      period: '2025–Present',
      research: 'LLM Evaluation, Human-AI Collaboration',
      publications: [['BenchMarker', 'One paper'], ' at ACL 2026; ', ['BenchMarkerUI', 'one demo paper'], ' at HCOMP 2026; one paper in preparation'],
      link: 'https://www.linkedin.com/in/jane-hj-oh/'
    },
    {
      name: 'Bhavya Rajasekaran',
      displayName: 'Bhavya Rajasekaran',
      degree: ['B.S. UMD', 'SWE @ Marriott International'],
      period: '2025',
      research: 'LLM Evaluation',
      publications: [['BenchMarker', 'One paper'], ' at ACL 2026'],
      link: 'https://www.linkedin.com/in/bhavya-rajasekaran-475bbb202/'
    },
    {
      name: 'Atrey Desai',
      displayName: 'Atrey Desai',
      degree: 'B.S. UMD',
      period: '2024–Present',
      research: 'LLM Evaluation',
      publications: [
        ['Language Models Generate Multiple-Choice Questions with Artifacts', 'One paper'],
        ' at MASC-SLL 2025; ', ['BenchMarker', 'two'], ' ',
        ['Test-Time Reasoners Are Strategic Multiple-Choice Test-Takers', 'papers'],
        ' at ACL 2026; ', ['Harder Benchmarks Are Not Always Better', 'one paper'], ' under review',
      ],
      link: 'https://atreydesai.com/'
    },
    {
      name: 'Matthew Shu',
      displayName: 'Matthew Shu',
      degree: ['B.S. Yale', 'M.S. Yale', 'ML @ Brain Co.'],
      period: '2023–2025',
      research: 'LLMs for Education, Alignment',
      publications: [
        ['SMART Mnemonics', 'Two'], ' ', ['KARL', 'papers'], ' at EMNLP 2024; ',
        ['A Good Plan is Hard to Find', 'one paper'], ' at EMNLP 2025',
      ],
      link: 'https://www.linkedin.com/in/mattshu/'
    },
    {
      name: 'Jerry He',
      displayName: 'Jerry He',
      degree: ['HS Student', 'B.S. Georgia Tech'],
      period: '2024–2025',
      research: 'LLMs for Education',
      project: 'Submitted an LLMs and education project to Marriotts Ridge High School’s Gifted and Talented Research Program',
      link: 'https://www.linkedin.com/in/jerryjhe/'
    }
  ];

  return (
    <section id="awesome-student-mentees" className="mb-12">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">{title}</h2>
      <div className="divide-y divide-gray-200 dark:divide-gray-700">
        {students.map((student, index) => (
          <div key={index} className="py-3 first:pt-0">
            <div className="flex items-baseline justify-between gap-x-4 gap-y-0.5 flex-wrap">
              <h4 className="text-[16px] font-bold text-gray-900 dark:text-white leading-snug">
                {student.link ? (
                  <a 
                    href={student.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-maroon-600 dark:text-maroon-400 hover:underline"
                  >
                    {student.displayName}
                  </a>
                ) : (
                  <span>{student.displayName}</span>
                )}
              </h4>
              <span className="text-[13.5px] text-gray-500 dark:text-gray-400 tabular-nums whitespace-nowrap">{student.period}</span>
            </div>
            <div className="text-[15px] leading-[1.48] text-gray-700 dark:text-gray-300">
              <p className="mt-0.5">
                {Array.isArray(student.degree) ? (
                  <span className="inline-flex items-center flex-wrap gap-1">
                    {student.degree.map((part, idx) => (
                      <React.Fragment key={idx}>
                        {idx > 0 && (
                          <ArrowRight className="inline-block w-3 h-3 mx-0.5 text-gray-500 dark:text-gray-400" />
                        )}
                        <span>{part}</span>
                      </React.Fragment>
                    ))}
                  </span>
                ) : (
                  student.degree
                )}
              </p>
              <p className="mt-0.5 text-gray-500 dark:text-gray-400">
                <span className="font-semibold text-gray-700 dark:text-gray-300">Research:</span> {student.research}
              </p>
              <p className="mt-0.5 text-gray-500 dark:text-gray-400">
                {student.project ? (
                  <>
                    <span className="font-semibold text-gray-700 dark:text-gray-300">Project:</span> {student.project}
                  </>
                ) : (
                  <>
                    <a 
                      href="#"
                      onClick={(e) => handleAuthorClick(student.name, e)}
                      className="font-semibold text-maroon-600 dark:text-maroon-400 hover:underline"
                    >
                      Publications:
                    </a>{' '}
                    <PublicationSummary parts={student.publications} />
                  </>
                )}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default AwesomeStudentMentees;
