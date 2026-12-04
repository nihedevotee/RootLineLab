import Container from '@/components/ui/Container';

export default function PageIntro({ label, title, description, compact = false, visual, children }) {
  const content = (
    <>
      {label && <p className="page-intro__label">{label}</p>}
      <h1>{title}</h1>
      {description && <p className="page-intro__description">{description}</p>}
      {children && <div className="page-intro__actions">{children}</div>}
    </>
  );

  return (
    <section className={compact ? 'page-intro page-intro--compact' : 'page-intro'}>
      <Container size="wide" className={visual ? 'page-intro__layout' : undefined}>
        {visual ? <><div>{content}</div>{visual}</> : content}
      </Container>
    </section>
  );
}
