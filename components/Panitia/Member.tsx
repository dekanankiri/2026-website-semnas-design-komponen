export default function Member(props: { members: String[] }) {
  return (
    <ol>
      {props.members.map((member, index) => (
        <li key={index} className="list-decimal mx-5">
          {member}
        </li>
      ))}
    </ol>
  );
}
