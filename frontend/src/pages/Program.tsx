import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import action from "../assets/action.jpeg";
import meetPhoto from "../assets/meet.jpg";
import Footer from "../components/Footer";
import Header from "../components/Header";

export default function Programs() {
  // Which tab is showing (reads the #hash in the URL on first load)
  const [tab, setTab] = useState(
    typeof window !== "undefined" &&
      [
        "body-transformation",
        "trainer-crash-course",
        "strategy-session",
      ].includes(window.location.hash.slice(1))
      ? window.location.hash.slice(1)
      : "body-transformation",
  );

  // Which FAQ is open (0 = first one, null = all closed)
  const [open, setOpen] = useState<number | null>(0);

  useEffect(() => {
    const onHash = () =>
      setTab(
        [
          "body-transformation",
          "trainer-crash-course",
          "strategy-session",
        ].includes(window.location.hash.slice(1))
          ? window.location.hash.slice(1)
          : "body-transformation",
      );
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  // Mobile: scroll the tab bar so the active tab is always visible
  useEffect(() => {
    document
      .querySelector('[role="tab"][aria-selected="true"]')
      ?.scrollIntoView({ inline: "center", block: "nearest" });
  }, [tab]);

  return (
    <>
      <Header active="Programs" />

      {/* ================= TAB BUTTONS ================= */}
      <div className="site-wrap">
        <div
          className="flex gap-1 overflow-x-auto overflow-y-hidden border-b-2 border-[#e5e5e5] [scrollbar-width:none] md:gap-2 [&::-webkit-scrollbar]:hidden"
          role="tablist"
          aria-label="Programs"
        >
          <button
            role="tab"
            className={`shrink-0 cursor-pointer whitespace-nowrap bg-transparent px-4 py-3 text-[0.9375rem] font-semibold md:px-5 md:py-3.5 md:text-base ${
              tab === "body-transformation"
                ? "text-ink shadow-[inset_0_-3px_0_var(--color-brand)]"
                : "text-muted"
            }`}
            aria-selected={tab === "body-transformation"}
            onClick={() => {
              setTab("body-transformation");
              window.history.replaceState(null, "", "#body-transformation");
            }}
          >
            Body Transformation Course
          </button>

          <button
            role="tab"
            className={`shrink-0 cursor-pointer whitespace-nowrap bg-transparent px-4 py-3 text-[0.9375rem] font-semibold md:px-5 md:py-3.5 md:text-base ${
              tab === "trainer-crash-course"
                ? "text-ink shadow-[inset_0_-3px_0_var(--color-brand)]"
                : "text-muted"
            }`}
            aria-selected={tab === "trainer-crash-course"}
            onClick={() => {
              setTab("trainer-crash-course");
              window.history.replaceState(null, "", "#trainer-crash-course");
            }}
          >
            Personal Trainer Crash Course
          </button>

          <button
            role="tab"
            className={`shrink-0 cursor-pointer whitespace-nowrap bg-transparent px-4 py-3 text-[0.9375rem] font-semibold md:px-5 md:py-3.5 md:text-base ${
              tab === "strategy-session"
                ? "text-ink shadow-[inset_0_-3px_0_var(--color-brand)]"
                : "text-muted"
            }`}
            aria-selected={tab === "strategy-session"}
            onClick={() => {
              setTab("strategy-session");
              window.history.replaceState(null, "", "#strategy-session");
            }}
          >
            Fitness &amp; Performance Strategy
          </button>
        </div>
      </div>

      <main role="tabpanel">
        {/* ================= TAB 1: BODY TRANSFORMATION ================= */}
        {tab === "body-transformation" && (
          <section className="site-wrap pt-6 md:pt-10">
            <h1 className="mb-5 text-[clamp(2rem,5vw,3rem)] font-semibold md:mb-8">
              Body Transformation Course
            </h1>
            <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-12 lg:gap-12">
              <div className="md:col-span-5">
                <h2 className="mb-4 text-[1.375rem] font-semibold leading-[1.25]">
                  Still confused about what <br className="hidden md:inline" />{" "}
                  actually works for building{" "}
                  <br className="hidden md:inline" /> a better body?
                </h2>
                <p className="mb-3 text-[0.9375rem] leading-[1.45]">
                  You've probably tried following different diets,{" "}
                  <br className="hidden md:inline" /> workouts, and fitness
                  advice. The problem isn't <br className="hidden md:inline" />{" "}
                  a lack of information.{" "}
                  <b>
                    It's knowing which <br className="hidden md:inline" />{" "}
                    information actually matters.
                  </b>
                </p>
                <p className="mb-3 text-[0.9375rem] leading-[1.45]">
                  In this FREE course, I'll walk you through the{" "}
                  <br className="hidden md:inline" /> 4 pillars of building a
                  body you can be proud of <br className="hidden md:inline" />{" "}
                  —without the unnecessary noise.
                </p>
                <p className="text-[0.9375rem] leading-[1.45]">
                  After watching the 4 pillars and if you are{" "}
                  <br className="hidden md:inline" /> ready to learn more about
                  my program, click <br className="hidden md:inline" /> below to
                  register for a one-on-one conversation.
                </p>
                <Link
                  id="book"
                  className="mt-6 block w-full rounded-[10px] bg-brand px-[22px] py-3 text-center text-[1.125rem] font-semibold text-white hover:brightness-90 md:inline-block md:w-auto"
                  to="/booking"
                >
                  Book a session
                </Link>
              </div>
              <div className="relative aspect-video w-full overflow-hidden bg-black md:col-span-7">
                <iframe
                  className="absolute inset-0 h-full w-full border-0"
                  src="https://www.youtube.com/embed/kEd97STL8dY"
                  title="Seven Principles of Training"
                  allowFullScreen
                />
              </div>
            </div>
          </section>
        )}

        {/* ================= TAB 2: TRAINER CRASH COURSE ================= */}
        {tab === "trainer-crash-course" && (
          <section className="site-wrap pt-6 md:pt-10">
            <h1 className="mb-5 text-[clamp(2rem,5vw,3rem)] font-semibold md:mb-8">
              Personal Trainer Crash Course
            </h1>
            <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-12 lg:gap-12">
              <div className="md:col-span-5">
                <h2 className="mb-4 text-[1.375rem] font-semibold leading-[1.25]">
                  Want a career in fitness but don't know where to start?
                </h2>
                <p className="mb-3 text-[0.9375rem] leading-[1.45]">
                  You don't need another random certification.
                </p>
                <p className="mb-3 text-[0.9375rem] leading-[1.45]">
                  You need to understand{" "}
                  <b>
                    what it actually takes to become a competent &amp; highly
                    recommended fitness professional.
                  </b>
                </p>
                <p className="mb-3 text-[0.9375rem] leading-[1.45]">
                  In this FREE crash course, I'll show you{" "}
                  <b>
                    how to start your personal training career the right way
                  </b>
                  , even if you don't have a traditional fitness background.
                </p>
                <p className="text-[0.9375rem] leading-[1.45]">
                  After watching the personal trainer crash course and if you
                  are ready to learn more about my program, click below to
                  register for a one-on-one conversation.
                </p>
                <Link
                  id="book"
                  className="mt-6 block w-full rounded-[10px] bg-brand px-[22px] py-3 text-center text-[1.125rem] font-semibold text-white hover:brightness-90 md:inline-block md:w-auto"
                  to="/booking"
                >
                  Book a session
                </Link>
              </div>
              <div className="relative aspect-video w-full overflow-hidden bg-black md:col-span-7">
                <iframe
                  className="absolute inset-0 h-full w-full border-0"
                  src="https://www.youtube.com/embed/n5BM2d-4kq8"
                  title="Personal Trainer Crash Course"
                  allowFullScreen
                />
              </div>
            </div>
          </section>
        )}

        {/* ================= TAB 3: STRATEGY SESSION ================= */}
        {tab === "strategy-session" && (
          <>
            {/* Hero */}
            <section className="site-wrap relative overflow-hidden pt-6">
              <div className="relative grid grid-cols-1 items-center gap-8 md:grid-cols-12">
                <div className="relative z-10 py-6 md:col-span-6 md:py-10">
                  <p className="mb-2 text-lg font-semibold text-[#00a8c6] md:text-xl">
                    Jah Agcaoili
                  </p>
                  <h1 className="mb-4 max-w-[520px] text-[clamp(2.25rem,5.5vw,3.75rem)] font-bold leading-[1.05] tracking-tight">
                    Fitness &amp; Performance Strategy Session
                  </h1>
                  <p className="max-w-[460px] text-[1.0625rem] font-semibold leading-[1.35]">
                    Stop Guessing and Confusing{" "}
                    <br className="hidden md:inline" /> Yourself. Start
                    Strategizing.
                  </p>
                </div>
                <div className="relative md:col-span-6">
                  <img
                    className="relative z-10 mx-auto h-[300px] w-full object-contain object-bottom md:h-[460px] md:scale-105"
                    src={action}
                    alt="Jah Agcaoili fitness and performance"
                  />
                </div>
              </div>
            </section>

            {/* Real talk */}
            <section className="site-wrap mt-10 md:mt-14 grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-12">
              <div className="text-[0.9375rem] leading-[1.4] md:col-span-6">
                <h2 className="mb-1.5 text-[1.75rem] font-bold leading-tight">
                  Real Talk
                </h2>
                <p className="mb-2">
                  You don't need more fitness information.{" "}
                  <b>You need to know what actually applies to you.</b> If
                  you've consumed countless fitness videos, read articles, tried
                  different approaches, and still find yourself unsure about
                  what to do next, this session is for you.
                </p>
                <p className="mb-2">
                  The Fitness &amp; Performance Strategy Session is a 1:1
                  consultation designed to help you make sense of your specific
                  situation, identify what actually matters, and build a
                  practical strategy you can execute.
                </p>
                <p className="mb-2">
                  We'll look at your situation, your goals, your current
                  approach, and the things that may be getting in the way. Then
                  we'll determine what you should{" "}
                  <b>keep, change, stop, or start doing.</b>
                </p>
                <p className="mb-2">
                  This isn't about giving you another generic fitness program.
                </p>
                <p className="text-[1.25rem] font-bold leading-[1.25]">
                  It's about giving you CLARITY.
                </p>
              </div>
              <div className="relative overflow-hidden rounded-[20px] bg-[#ddd] md:col-span-6">
                <img
                  className="aspect-[4/3] w-full object-cover"
                  src={meetPhoto}
                  alt="1:1 consultation session"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#00a8c6]/60 to-transparent" />
              </div>
            </section>

            {/* What we'll work on */}
            <section className="site-wrap mt-12 md:mt-16 grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-12">
              <div className="relative order-2 overflow-hidden rounded-[20px] bg-[#ddd] md:order-1 md:col-span-6">
                <img
                  className="aspect-[4/3] w-full object-cover"
                  src={meetPhoto}
                  alt="Training and strategy discussion"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#00a8c6]/60 to-transparent" />
              </div>
              <div className="order-1 text-[0.9375rem] leading-[1.35] md:order-2 md:col-span-6">
                <h2 className="mb-1 text-[1.75rem] font-bold leading-tight">
                  What we'll work on
                </h2>
                <p className="mb-1">
                  Depending on your situation, we may discuss:
                </p>
                <ul className="mb-2.5 list-disc space-y-0 pl-5 text-[0.875rem] leading-[1.35]">
                  <li>Your current training and exercise approach</li>
                  <li>Nutrition and eating strategies</li>
                  <li>Body composition and physique goals</li>
                  <li>Strength, conditioning, and performance</li>
                  <li>Training structure and exercise selection</li>
                  <li>Recovery and lifestyle factors</li>
                  <li>Conflicting fitness information you've encountered</li>
                  <li>Problems you've been struggling to solve</li>
                  <li>
                    What you've already tried and why it may not be working
                  </li>
                  <li>Practical next steps based on your specific situation</li>
                </ul>
                <p className="leading-[1.35]">
                  The goal is simple,{" "}
                  <b>
                    leave the session knowing what to do next and why you're
                    doing it.
                  </b>
                </p>
              </div>
            </section>

            {/* Tiers */}
            <section className="site-wrap mt-14 md:mt-20">
              <h2 className="mb-8 text-center text-[1.75rem] font-bold">
                Choose your session
              </h2>
              <div className="mx-auto grid max-w-[920px] grid-cols-1 items-start gap-8 md:grid-cols-2">
                {/* ---- Tier 1 ---- */}
                <div>
                  <div className="rounded-[20px] bg-[#00a8c6] p-6 text-white shadow-sm">
                    <div className="text-[0.9375rem] font-medium">
                      Tier 1: Strategy Call
                    </div>
                    <div className="my-1.5 text-[2.25rem] font-bold leading-none md:text-[2.5rem]">
                      P 2,999.00
                      <span className="ml-1 text-sm font-normal">/session</span>
                    </div>
                    <p className="mt-2 min-h-[40px] text-[0.8125rem] leading-[1.4] text-white/95">
                      For those who need expert perspective, clarity,{" "}
                      <br className="hidden md:inline" /> and a practical
                      direction.
                    </p>
                    <a
                      className="mt-4 block w-full rounded-[10px] bg-[#18181b] px-[22px] py-3 text-center text-base font-semibold text-white hover:brightness-90"
                      href="https://calendly.com/REPLACE_ME"
                    >
                      Book your session
                    </a>
                  </div>
                  <h4 className="mb-3 mt-5 text-base font-bold">
                    What's included
                  </h4>
                  <ul className="m-0 flex list-none flex-col gap-3 p-0 text-sm leading-[1.4]">
                    <li className="flex items-start gap-3">
                      <svg
                        fill="none"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        className="mt-px h-5 w-5 shrink-0 text-[#00a8c6]"
                        viewBox="0 0 24 24"
                        strokeWidth="2"
                      >
                        <path d="M21.5 12a9.5 9.5 0 1 1-4.2-7.9" />
                        <path d="M8 11.5l4 4 9-9.5" />
                      </svg>
                      <span>60-minute 1:1 Strategy Call</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <svg
                        fill="none"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        className="mt-px h-5 w-5 shrink-0 text-[#00a8c6]"
                        viewBox="0 0 24 24"
                        strokeWidth="2"
                      >
                        <path d="M21.5 12a9.5 9.5 0 1 1-4.2-7.9" />
                        <path d="M8 11.5l4 4 9-9.5" />
                      </svg>
                      <span>
                        Personalized discussion based on your situation
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <svg
                        fill="none"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        className="mt-px h-5 w-5 shrink-0 text-[#00a8c6]"
                        viewBox="0 0 24 24"
                        strokeWidth="2"
                      >
                        <path d="M21.5 12a9.5 9.5 0 1 1-4.2-7.9" />
                        <path d="M8 11.5l4 4 9-9.5" />
                      </svg>
                      <span>Strategic recommendations and next steps</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <svg
                        fill="none"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        className="mt-px h-5 w-5 shrink-0 text-[#00a8c6]"
                        viewBox="0 0 24 24"
                        strokeWidth="2"
                      >
                        <path d="M21.5 12a9.5 9.5 0 1 1-4.2-7.9" />
                        <path d="M8 11.5l4 4 9-9.5" />
                      </svg>
                      <span>
                        <b>1 Email Check-In</b> based on the timeline we
                        establish during the session
                      </span>
                    </li>
                  </ul>
                  <p className="mt-5 text-sm font-semibold leading-[1.45]">
                    Best for someone who already has the ability to execute but
                    needs an expert to help make sense of their situation.
                  </p>
                </div>

                {/* ---- Tier 2 ---- */}
                <div>
                  <div className="rounded-[20px] bg-[#d49b27] p-6 text-white shadow-sm">
                    <div className="text-[0.9375rem] font-medium">
                      Tier 2: Strategy + Clarity Call
                    </div>
                    <div className="my-1.5 text-[2.25rem] font-bold leading-none md:text-[2.5rem]">
                      P 6,499.00
                      <span className="ml-1 text-sm font-normal">/session</span>
                    </div>
                    <p className="mt-2 min-h-[40px] text-[0.8125rem] leading-[1.4] text-white/95">
                      For situations that require more than a single{" "}
                      <br className="hidden md:inline" />
                      conversation.
                    </p>
                    <a
                      className="mt-4 block w-full rounded-[10px] bg-[#18181b] px-[22px] py-3 text-center text-base font-semibold text-white hover:brightness-90"
                      href="https://calendly.com/REPLACE_ME"
                    >
                      Book your session
                    </a>
                  </div>
                  <h4 className="mb-3 mt-5 text-base font-bold">
                    What's included
                  </h4>
                  <ul className="m-0 flex list-none flex-col gap-3 p-0 text-sm leading-[1.4]">
                    <li className="flex items-start gap-3">
                      <svg
                        fill="none"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        className="mt-px h-5 w-5 shrink-0 text-[#d49b27]"
                        viewBox="0 0 24 24"
                        strokeWidth="2"
                      >
                        <path d="M21.5 12a9.5 9.5 0 1 1-4.2-7.9" />
                        <path d="M8 11.5l4 4 9-9.5" />
                      </svg>
                      <span>60-minute 1:1 Strategy Call</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <svg
                        fill="none"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        className="mt-px h-5 w-5 shrink-0 text-[#d49b27]"
                        viewBox="0 0 24 24"
                        strokeWidth="2"
                      >
                        <path d="M21.5 12a9.5 9.5 0 1 1-4.2-7.9" />
                        <path d="M8 11.5l4 4 9-9.5" />
                      </svg>
                      <span>
                        Personalized discussion based on your situation
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <svg
                        fill="none"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        className="mt-px h-5 w-5 shrink-0 text-[#d49b27]"
                        viewBox="0 0 24 24"
                        strokeWidth="2"
                      >
                        <path d="M21.5 12a9.5 9.5 0 1 1-4.2-7.9" />
                        <path d="M8 11.5l4 4 9-9.5" />
                      </svg>
                      <span>
                        <b>Implementation Roadmap</b> containing your step by
                        step execution.
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <svg
                        fill="none"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        className="mt-px h-5 w-5 shrink-0 text-[#d49b27]"
                        viewBox="0 0 24 24"
                        strokeWidth="2"
                      >
                        <path d="M21.5 12a9.5 9.5 0 1 1-4.2-7.9" />
                        <path d="M8 11.5l4 4 9-9.5" />
                      </svg>
                      <span>
                        <b>Clarity Call</b> for follow-up questions and
                        clarification
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <svg
                        fill="none"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                        className="mt-px h-5 w-5 shrink-0 text-[#d49b27]"
                        viewBox="0 0 24 24"
                        strokeWidth="2"
                      >
                        <path d="M21.5 12a9.5 9.5 0 1 1-4.2-7.9" />
                        <path d="M8 11.5l4 4 9-9.5" />
                      </svg>
                      <span>
                        <b>1 FREE Email Check-In</b> based on the timeline we
                        establish
                      </span>
                    </li>
                  </ul>
                  <p className="mt-5 text-sm font-semibold leading-[1.45]">
                    This gives you something you can revisit after the session
                    and a structured opportunity to clarify things as you begin
                    implementing the strategy.
                  </p>
                </div>
              </div>
            </section>

            {/* How booking works */}
            <section className="site-wrap mt-14 md:mt-20">
              <h2 className="mb-8 text-center text-[1.75rem] font-bold">
                How booking works
              </h2>
              <div className="mx-auto grid max-w-[960px] grid-cols-1 gap-8 text-center md:grid-cols-3">
                <div>
                  <svg
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="mx-auto mb-3 h-8 w-8 text-[#00a8c6]"
                    viewBox="0 0 24 24"
                    strokeWidth="1.6"
                  >
                    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
                  </svg>
                  <div className="text-xs font-extrabold tracking-wide text-[#00a8c6]">
                    STEP 1:
                  </div>
                  <h4 className="my-1 text-base font-bold">Book your call</h4>
                  <p className="mx-auto max-w-[240px] text-sm leading-[1.45]">
                    Choose your preferred package and book your session through
                    Calendly.
                  </p>
                  <a
                    className="mt-4 inline-block rounded-[8px] bg-[#00a8c6] px-5 py-2.5 text-sm font-semibold text-white hover:brightness-90"
                    href="https://calendly.com/REPLACE_ME"
                  >
                    Book at Calendly
                  </a>
                </div>
                <div>
                  <svg
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="mx-auto mb-3 h-8 w-8 text-[#d49b27]"
                    viewBox="0 0 24 24"
                    strokeWidth="1.6"
                  >
                    <rect x="3.5" y="5" width="17" height="15" rx="2" />
                    <path d="M3.5 10h17M8 3v4M16 3v4M8 14h2M14 14h2" />
                  </svg>
                  <div className="text-xs font-extrabold tracking-wide text-[#d49b27]">
                    STEP 2:
                  </div>
                  <h4 className="my-1 text-base font-bold">
                    Confirm your schedule
                  </h4>
                  <p className="mx-auto max-w-[240px] text-sm leading-[1.45]">
                    Once your booking is submitted, you'll receive a Google
                    Calendar invite confirming the session.
                  </p>
                </div>
                <div>
                  <svg
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="mx-auto mb-3 h-8 w-8 text-[#e11d48]"
                    viewBox="0 0 24 24"
                    strokeWidth="1.6"
                  >
                    <path d="M4 4h16v12H9l-5 4V4z" />
                  </svg>
                  <div className="text-xs font-extrabold tracking-wide text-[#e11d48]">
                    STEP 3:
                  </div>
                  <h4 className="my-1 text-base font-bold">Show up ready</h4>
                  <p className="mx-auto max-w-[240px] text-sm leading-[1.45]">
                    Bring your questions, concerns, experiences, and whatever
                    you've been struggling with.
                  </p>
                </div>
              </div>
              <p className="mt-8 text-center">
                <b className="text-sm font-bold">
                  Take notes. Ask questions. Challenge assumptions.
                </b>
                <br />
                <span className="text-[0.8125rem]">
                  The goal isn't just to give you answers. It's to help you
                  understand the reasoning behind them.
                </span>
              </p>
            </section>

            {/* FAQ */}
            <section className="mx-auto mt-14 max-w-[820px] px-5 md:mt-20 md:px-6">
              <h2 className="mb-6 text-center text-[1.75rem] font-bold">
                Frequently Asked Questions
              </h2>

              {/* FAQ 1 */}
              <div>
                <button
                  aria-expanded={open === 0}
                  onClick={() => setOpen(open === 0 ? null : 0)}
                  className="flex w-full items-center justify-between gap-4 border-b border-[#b5b5b5] bg-transparent px-1 py-4 text-left text-base font-semibold"
                >
                  <span>Is this coaching?</span>
                  <svg
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="h-6 w-6 shrink-0"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <path d={open === 0 ? "M7.5 12h9" : "M7.5 12h9M12 7.5v9"} />
                  </svg>
                </button>
                {open === 0 && (
                  <div className="px-1 py-4 text-sm leading-[1.6]">
                    <b>No. This is strategization.</b>
                    <p className="mt-3">
                      A coaching relationship involves ongoing guidance,
                      implementation, monitoring, and adjustment. A Strategy
                      Session is different. We assess your situation, identify
                      what matters, and develop a direction you can execute
                      yourself.
                    </p>
                    <p className="mt-3">
                      If you need someone to continuously guide and monitor your
                      training, nutrition, or progress, that's where 1:1
                      Coaching comes in.
                    </p>
                  </div>
                )}
              </div>

              {/* FAQ 2 */}
              <div>
                <button
                  aria-expanded={open === 1}
                  onClick={() => setOpen(open === 1 ? null : 1)}
                  className="flex w-full items-center justify-between gap-4 border-b border-[#b5b5b5] bg-transparent px-1 py-4 text-left text-base font-semibold"
                >
                  <span>What happens after the call?</span>
                  <svg
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="h-6 w-6 shrink-0"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <path d={open === 1 ? "M7.5 12h9" : "M7.5 12h9M12 7.5v9"} />
                  </svg>
                </button>
                {open === 1 && (
                  <div className="px-1 py-4 text-sm leading-[1.6]">
                    <p>
                      You leave with a clear direction: what to keep, change,
                      stop, and start, and the reasoning behind each
                      recommendation.
                    </p>
                    <p className="mt-3">
                      Tier 1 includes one email check-in based on the timeline
                      we set during the session. Tier 2 adds an Implementation
                      Roadmap you can revisit and a Clarity Call for follow-up
                      questions.
                    </p>
                  </div>
                )}
              </div>

              {/* FAQ 3 */}
              <div>
                <button
                  aria-expanded={open === 2}
                  onClick={() => setOpen(open === 2 ? null : 2)}
                  className="flex w-full items-center justify-between gap-4 border-b border-[#b5b5b5] bg-transparent px-1 py-4 text-left text-base font-semibold"
                >
                  <span>Can I message you after the Strategy Session?</span>
                  <svg
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="h-6 w-6 shrink-0"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <path d={open === 2 ? "M7.5 12h9" : "M7.5 12h9M12 7.5v9"} />
                  </svg>
                </button>
                {open === 2 && (
                  <div className="px-1 py-4 text-sm leading-[1.6]">
                    <p>
                      Use the check-in included in your tier. Tier 1 includes 1
                      email check-in; Tier 2 includes 1 FREE email check-in and
                      a Clarity Call.
                    </p>
                    <p className="mt-3">
                      Ongoing access and continuous messaging are part of 1:1
                      Coaching, not a Strategy Session.
                    </p>
                  </div>
                )}
              </div>

              {/* FAQ 4 */}
              <div>
                <button
                  aria-expanded={open === 3}
                  onClick={() => setOpen(open === 3 ? null : 3)}
                  className="flex w-full items-center justify-between gap-4 border-b border-[#b5b5b5] bg-transparent px-1 py-4 text-left text-base font-semibold"
                >
                  <span>
                    Do I have to strictly follow your recommendations?
                  </span>
                  <svg
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="h-6 w-6 shrink-0"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <path d={open === 3 ? "M7.5 12h9" : "M7.5 12h9M12 7.5v9"} />
                  </svg>
                </button>
                {open === 3 && (
                  <div className="px-1 py-4 text-sm leading-[1.6]">
                    <p>
                      No. The goal is for you to understand why a recommendation
                      makes sense for your situation, so you can apply it—and
                      adjust it—with confidence.
                    </p>
                  </div>
                )}
              </div>

              {/* FAQ 5 */}
              <div>
                <button
                  aria-expanded={open === 4}
                  onClick={() => setOpen(open === 4 ? null : 4)}
                  className="flex w-full items-center justify-between gap-4 border-b border-[#b5b5b5] bg-transparent px-1 py-4 text-left text-base font-semibold"
                >
                  <span>Who is this for?</span>
                  <svg
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="h-6 w-6 shrink-0"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <path d={open === 4 ? "M7.5 12h9" : "M7.5 12h9M12 7.5v9"} />
                  </svg>
                </button>
                {open === 4 && (
                  <div className="px-1 py-4 text-sm leading-[1.6]">
                    <p>
                      This is for people who already have some training or
                      nutrition experience but feel stuck in a sea of
                      conflicting advice, and want an expert to help them decide
                      what actually applies to them.
                    </p>
                  </div>
                )}
              </div>

              {/* FAQ 6 */}
              <div>
                <button
                  aria-expanded={open === 5}
                  onClick={() => setOpen(open === 5 ? null : 5)}
                  className="flex w-full items-center justify-between gap-4 border-b border-[#b5b5b5] bg-transparent px-1 py-4 text-left text-base font-semibold"
                >
                  <span>Who is this NOT for?</span>
                  <svg
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="h-6 w-6 shrink-0"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <path d={open === 5 ? "M7.5 12h9" : "M7.5 12h9M12 7.5v9"} />
                  </svg>
                </button>
                {open === 5 && (
                  <div className="px-1 py-4 text-sm leading-[1.6]">
                    <p>
                      This isn't for anyone looking for a done-for-you program,
                      continuous day-to-day monitoring, or medical clearance and
                      treatment. Those needs are better served by 1:1 Coaching
                      or an appropriate healthcare professional.
                    </p>
                  </div>
                )}
              </div>
            </section>

            {/* CTA */}
            <section className="site-wrap mt-14 md:mt-20 grid grid-cols-1 items-center gap-10 pb-12 md:grid-cols-12 md:gap-12">
              <h2 className="text-[clamp(2.25rem,5vw,3.5rem)] font-bold leading-[1.08] md:col-span-6">
                You don't <br className="hidden md:inline" /> need another
                random <br className="hidden md:inline" /> fitness tip
              </h2>
              <div className="text-[0.9375rem] leading-[1.6] mt-2 md:col-span-6">
                <p className="mb-5">
                  You need to know which information matters{" "}
                  <br className="hidden md:inline" /> for your situation. So,
                  let's make sense of it. :)
                </p>
                <p>
                  Stop Doing Random Things That Make No{" "}
                  <br className="hidden md:inline" /> Sense. Start Strategizing
                  &amp; Execute What <br className="hidden md:inline" /> Works.
                </p>
                <Link
                  className="mt-5 inline-block rounded-[8px] bg-[#00a8c6] px-6 py-3 text-base font-semibold text-white hover:brightness-90"
                  to="/booking"
                >
                  Book a session
                </Link>
              </div>
            </section>
          </>
        )}
      </main>

      <Footer />
    </>
  );
}
