import { useParams } from "@solidjs/router";
import { TalkForm } from "../components/TalkForm";
import { talkBySlug } from "../content/talk";

export default function Talk() {
  const params = useParams();
  const variant = () => talkBySlug(params.variant);

  return (
    <section class="wrap page-hero">
      <h1>{variant().title}</h1>
      <p class="lede">{variant().lede}</p>
      <div style={{ "margin-top": "32px" }}>
        <TalkForm title={variant().title} />
      </div>
    </section>
  );
}
