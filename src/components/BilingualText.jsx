function BilingualText({ en, hi, className = "" }) {
  return (
    <span className={`bilingual-text ${className}`}>
      <span>{en}</span>
      <span lang="hi">{hi}</span>
    </span>
  );
}

export default BilingualText;
