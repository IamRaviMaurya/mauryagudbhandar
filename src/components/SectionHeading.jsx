function SectionHeading({ eyebrow, eyebrowHi, title, titleHi, className = "" }) {
  return (
    <div className={`section-heading ${className}`} data-reveal>
      <p className="eyebrow">
        <span>{eyebrow}</span>
        {eyebrowHi && <span lang="hi">{eyebrowHi}</span>}
      </p>
      <h2>{title}</h2>
      {titleHi && (
        <p className="title-hi" lang="hi">
          {titleHi}
        </p>
      )}
    </div>
  );
}

export default SectionHeading;
