import { TEAM } from "../data/site";
import { useGsap } from "../lib/gsap";

/* deterministic pseudo-random in [0, 1): the same on the server and in the browser */
const rand = (i) => {
  const x = Math.sin(i * 78.233) * 43758.5453;
  return x - Math.floor(x);
};

const chars = (word, cls) =>
  [...word].map((ch, i) => (
    <span key={i} className={`cfounder__ch ${cls}`}>{ch}</span>
  ));

/** Founder introduction: the name assembles out of the dark letter by letter, a cyan
    light passes through it, then the role, bio, quote and expertise follow. Everything is
    visible without JS or with reduced motion; GSAP only animates from hidden on scroll. */
export default function CinematicFounder({ person = TEAM[0] }) {
  const [first] = person.name.split(" ");

  const ref = useGsap((gsap, _, el) => {
    const q = gsap.utils.selector(el);
    const small = window.matchMedia("(max-width: 699px)").matches;
    const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 65%", once: true } });

    tl.from(q(".cfounder__glow"), { opacity: 0, scale: 0.6, duration: 1.6, ease: "power2.out" }, 0);
    if (small) {
      tl.from(q(".cfounder__ch--a"), { yPercent: 60, opacity: 0, duration: 0.7, ease: "power3.out", stagger: 0.04 }, 0.1);
    } else {
      // each letter of the first name flies in from its own direction, out of focus
      tl.from(q(".cfounder__ch--a"), {
        x: (i) => (rand(i) - 0.5) * 600,
        y: (i) => (rand(i + 9) - 0.5) * 420,
        rotate: (i) => (rand(i + 3) - 0.5) * 70,
        scale: 1.8,
        opacity: 0,
        filter: "blur(18px)",
        duration: 1.3,
        ease: "expo.out",
        stagger: { each: 0.06, from: "random" },
      }, 0.15);
    }
    tl.from(q(".cfounder__dot"), { scale: 0, duration: 0.5, ease: "back.out(3)" }, small ? 0.5 : 1)
      .fromTo(q(".cfounder__light"), { x: 0, xPercent: -120 }, { x: 0, xPercent: 120, duration: 1.6, ease: "power2.inOut" }, "-=0.4")
      .from(q(".cfounder__label, .cfounder__role"), { y: 20, opacity: 0, duration: 0.7, ease: "power3.out", stagger: 0.08 }, "-=1.2")
      .from(q(".cfounder__bio, .cfounder__quote, .cfounder__h"), { y: 30, opacity: 0, duration: 0.9, ease: "power3.out", stagger: 0.1 }, "-=0.8")
      .from(q(".cfounder__exp li"), { y: 24, opacity: 0, duration: 0.6, ease: "power3.out", stagger: 0.07 }, "-=0.7");
  });

  return (
    <section ref={ref} className="cfounder" aria-labelledby="cfounder-name">
      <div className="cfounder__dust" aria-hidden="true" />
      <div className="cfounder__glow" aria-hidden="true" />
      <div className="cfounder__in">
        <p className="cfounder__label">Meet the founder</p>
        <h2 id="cfounder-name" className="cfounder__name">
          <span className="sr-only">{person.name}</span>
          <span className="cfounder__line" aria-hidden="true">
            {chars(first, "cfounder__ch--a")}<span className="cfounder__dot" />
          </span>
          <span className="cfounder__light" aria-hidden="true" />
        </h2>
        <div className="cfounder__body">
          <div>
            <p className="cfounder__role">{person.role}, Codefloor IT Tech LLP</p>
            <p className="cfounder__bio">{person.bio}</p>
            {person.quote && <blockquote className="cfounder__quote"><p>“{person.quote}”</p></blockquote>}
          </div>
          {person.expertise && (
            <div>
              <h3 className="cfounder__h">Areas of expertise</h3>
              <ul className="cfounder__exp">
                {person.expertise.map((e, i) => (
                  <li key={e}><span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>{e}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
