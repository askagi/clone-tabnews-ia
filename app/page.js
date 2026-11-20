const frases = [
  "Cuide do seu corpo: é o único lugar onde você vai morar a vida inteira.",
  "Pequenos hábitos todos os dias constroem grandes mudanças.",
  "Você não precisa ser perfeito, só precisa continuar.",
];

export default function Home() {
  return (
    <>
      <h1>Bem-Estar Diário</h1>
      {frases.map((frase) => (
        <p key={frase} className="frase">
          {frase}
        </p>
      ))}
    </>
  );
}
