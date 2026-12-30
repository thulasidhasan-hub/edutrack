const base = 'https://cdn.jsdelivr.net/npm/devicon@2.18.0/icons';

// Order mukkiyam: javascript, java-kku munnaadi irukkanum
const logos = [
  [/python/, 'python'],
  [/javascript|\bjs basics\b/, 'javascript'],
  [/\bjava\b/, 'java'],
  [/react/, 'react'],
  [/node/, 'nodejs'],
  [/mysql|\bsql\b/, 'mysql'],
  [/html/, 'html5'],
  [/\bcss\b/, 'css3'],
  [/mongo/, 'mongodb'],
  [/\bgit\b|github/, 'git'],
  [/\bphp\b/, 'php'],
  [/angular/, 'angularjs'],
  [/bootstrap/, 'bootstrap'],
  [/machine learning|\bai\b|\bml\b|artificial intelligence|deep learning/, 'tensorflow'],
];

export default function CourseIcon({ course }) {
  const match = logos.find(([pattern]) => pattern.test(course.name.toLowerCase()));
  const src = course.image_url || (match && `${base}/${match[1]}/${match[1]}-original.svg`);

  if (!src) return <span style={{ fontSize: 48 }}>{course.icon || '📘'}</span>;

  return (
    <img
      src={src}
      alt={course.name}
      width="56"
      height="56"
      style={{ objectFit: 'contain' }}
    />
  );
}