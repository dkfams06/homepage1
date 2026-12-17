/** 질문을 h3로 둔 접이식 FAQ. 레퍼런스와 같이 details/summary를 쓴다. */
export function Faq({ items }: { items: { id: string; question: string; answer: string }[] }) {
  return (
    <div className="faq">
      {items.map((item) => (
        <details key={item.id}>
          <summary>
            <h3>{item.question}</h3>
          </summary>
          <div className="a">
            <p>{item.answer}</p>
          </div>
        </details>
      ))}
    </div>
  );
}
