import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const DevianPortfolio = () => {
  const heroSceneRef = useRef(null);
  const heroAfterRef = useRef(null);
  const marqueeTrackRef = useRef(null);
  const contactInnerRef = useRef(null);
  const creativeSectionRef = useRef(null);
  const wordsSectionRef = useRef(null);
  const wordTextRef = useRef(null);
  const statsSectionRef = useRef(null);
  const expertiseSectionRef = useRef(null);
  const worksSectionRef = useRef(null);
  const contactSectionRef = useRef(null);

  const [selectedWork, setSelectedWork] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedWeek, setSelectedWeek] = useState(null);
  const [isWeekModalOpen, setIsWeekModalOpen] = useState(false);

  const worksData = [
    {
      id: '01',
      name: 'Hosting of Webinar 1',
      category: 'EDTECH / ONLINE LEARNING',
      description: 'An innovative AI-powered learning platform that adapts to individual student needs and provides personalized educational experiences. The platform uses machine learning algorithms to analyze student performance and create customized learning paths.',
      client: 'EduTech Solutions',
      duration: '6 months',
      technologies: 'React, Node.js, TensorFlow',
      role: 'Lead Developer & UX Designer',
      link: 'https://example.com/smart-brain'
    },
    {
      id: '02',
      name: 'Hosting of Webinar 2',
      category: 'EDTECH / TECHNOLOGY EDUCATION',
      description: 'A comprehensive coding education platform designed to teach programming through interactive projects and real-world applications. Features include live coding environments, peer collaboration tools, and progress tracking.',
      client: 'DeKode Academy',
      duration: '4 months',
      technologies: 'Vue.js, Python, WebSocket',
      role: 'Full Stack Developer',
      link: 'https://example.com/dekode'
    },
    {
      id: '03',
      name: 'Installation of WI-FI',
      category: 'CREATIVE SERVICES / AUTOMOTIVE',
      description: 'A digital platform connecting automotive painting professionals with clients. Features real-time booking, portfolio management, and automated quoting system based on vehicle specifications and service requirements.',
      client: 'Repli Auto Services',
      duration: '3 months',
      technologies: 'Next.js, PostgreSQL, Stripe API',
      role: 'Frontend Developer',
      link: 'https://example.com/repli'
    },
    {
      id: '04',
      name: 'Fixed Server',
      category: 'EDTECH / NON-PROFIT EDUCATION',
      description: 'A non-profit educational platform providing free learning resources to underserved communities worldwide. Includes multilingual content, offline capabilities, and volunteer matching system for tutors.',
      client: 'Bright Futures Foundation',
      duration: '8 months',
      technologies: 'React Native, Firebase, AWS',
      role: 'Technical Lead',
      link: 'https://example.com/bright-futures'
    },
    {
      id: '05',
      name: 'Designing of E-Certificates',
      category: 'EDTECH / NON-PROFIT EDUCATION',
      description: 'A non-profit educational platform providing free learning resources to underserved communities worldwide. Includes multilingual content, offline capabilities, and volunteer matching system for tutors.',
      client: 'Bright Futures Foundation',
      duration: '8 months',
      technologies: 'React Native, Firebase, AWS',
      role: 'Technical Lead',
      link: 'https://example.com/bright-futures'
    }
  ];

  const weeksData = [
    {
      id: '01',
      name: 'WEEK ONE',
      category: 'UX / INTERFACE',
      description: 'Introduction to user experience design principles, wireframing, and prototyping. This week focuses on understanding user needs, creating user personas, and developing intuitive interface designs.',
      topics: 'User Research, Wireframing, Prototyping, User Testing',
      duration: '5 days',
      instructor: 'Sarah Johnson',
      images: [
        'https://images.unsplash.com/photo-1559028006-448665bd7c7f?w=600&q=80&fit=crop',
        'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=600&q=80&fit=crop',
        'https://images.unsplash.com/photo-1559028012-cdad43627ed3?w=600&q=80&fit=crop'
      ],
      outcomes: 'Students will learn to create user-centered designs and conduct usability testing'
    },
    {
      id: '02',
      name: 'WEEK TWO',
      category: 'ENGINEERING',
      description: 'Deep dive into frontend development with modern frameworks and tools. This week covers component-based architecture, state management, and performance optimization techniques.',
      topics: 'React Hooks, State Management, Performance, Testing',
      duration: '5 days',
      instructor: 'Mike Chen',
      images: [
        'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=600&q=80&fit=crop',
        'https://images.unsplash.com/photo-1522252234503-e356532cafd5?w=600&q=80&fit=crop',
        'https://images.unsplash.com/photo-1517180102446-f3ece451e9d8?w=600&q=80&fit=crop'
      ],
      outcomes: 'Students will build production-ready React applications with best practices'
    },
    {
      id: '03',
      name: 'WEEK THREE',
      category: 'BRANDING',
      description: 'Comprehensive brand identity development including logo design, typography, color theory, and visual language systems. Students will create complete brand guidelines.',
      topics: 'Logo Design, Typography, Color Theory, Brand Guidelines',
      duration: '5 days',
      instructor: 'Emily Davis',
      images: [
        'https://images.unsplash.com/photo-1561070791-2526c3024423?w=600&q=80&fit=crop',
        'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&q=80&fit=crop',
        'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80&fit=crop'
      ],
      outcomes: 'Students will develop complete brand identities and professional design systems'
    }
  ];

  const openModal = (work) => {
    setSelectedWork(work);
    setIsModalOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedWork(null);
    document.body.style.overflow = 'unset';
  };

  const openWeekModal = (week) => {
    setSelectedWeek(week);
    setIsWeekModalOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeWeekModal = () => {
    setIsWeekModalOpen(false);
    setSelectedWeek(null);
    document.body.style.overflow = 'unset';
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();

      // HERO ZOOM
      const heroScene = heroSceneRef.current;
      const heroAfter = heroAfterRef.current;
      const heroSection = document.querySelector('#hero');

      if (heroScene && heroAfter && heroSection) {
        gsap.to(heroScene, {
          scale: 20,
          transformOrigin: '50% 50%',
          ease: 'none',
          scrollTrigger: {
            trigger: heroSection,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1.2,
            onUpdate(self) {
              const p = self.progress;
              const sceneAlpha = p < 0.55 ? 1 : gsap.utils.mapRange(0.55, 0.72, 1, 0, p);
              const afterAlpha = p < 0.60 ? 0 : gsap.utils.mapRange(0.60, 0.78, 0, 1, p);
              heroScene.style.opacity = Math.max(0, sceneAlpha);
              heroAfter.style.opacity = Math.min(1, Math.max(0, afterAlpha));
            }
          }
        });
      }

      // Hero images entrance
      const heroImgs = document.querySelectorAll('.hero__img');
      if (heroImgs.length > 0) {
        gsap.from(heroImgs, {
          opacity: 0,
          y: 50,
          scale: 0.92,
          stagger: 0.1,
          duration: 1,
          delay: 0.2,
          ease: 'power3.out'
        });
      }

      // CREATIVE - words slide up
      const creativeSection = creativeSectionRef.current;
      if (creativeSection) {
        const words = creativeSection.querySelectorAll('.creative__word');
        if (words.length > 0) {
          gsap.to(words, {
            y: 0,
            stagger: 0.18,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: creativeSection,
              start: 'top 65%',
              toggleActions: 'play none none reverse'
            }
          });
        }
      }

      // WORD REVEAL
      const wordText = wordTextRef.current;
      if (wordText) {
        const wordSpans = wordText.querySelectorAll('span');
        const total = wordSpans.length;
        wordSpans.forEach((span, i) => {
          const startPct = (i / total) * 70;
          const endPct = ((i + 1) / total) * 70 + 8;
          gsap.to(span, {
            opacity: 1,
            y: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: wordsSectionRef.current,
              start: `top+=${startPct}% top`,
              end: `top+=${endPct}% top`,
              scrub: 0.5
            }
          });
        });
      }

      // STATS
      const statsSection = statsSectionRef.current;
      if (statsSection) {
        const stats = statsSection.querySelectorAll('.stat');
        if (stats.length > 0) {
          gsap.to(stats, {
            opacity: 1,
            y: 0,
            stagger: 0.12,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: statsSection,
              start: 'top 75%',
              toggleActions: 'play none none reverse'
            }
          });
        }
      }

      // SERVICES
      const expertiseSection = expertiseSectionRef.current;
      if (expertiseSection) {
        const services = expertiseSection.querySelectorAll('.service');
        services.forEach((el, i) => {
          gsap.to(el, {
            opacity: 1,
            x: 0,
            duration: 0.8,
            delay: i * 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
              toggleActions: 'play none none reverse'
            }
          });
        });
      }

      // WORKS — gsap.from so items are visible by default in CSS
      const worksSection = worksSectionRef.current;
      if (worksSection) {
        const workItems = worksSection.querySelectorAll('.work-item');
        if (workItems.length > 0) {
          gsap.from(workItems, {
            opacity: 0,
            y: 70,
            stagger: 0.1,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: worksSection,
              start: 'top 85%',
              toggleActions: 'play none none none'
            }
          });
        }
      }

      // CONTACT
      const contactInner = contactInnerRef.current;
      const contactSection = contactSectionRef.current;
      if (contactInner && contactSection) {
        gsap.to(contactInner, {
          opacity: 1,
          scale: 1,
          duration: 1,
          ease: 'back.out(1.2)',
          scrollTrigger: {
            trigger: contactSection,
            start: 'top 70%',
            toggleActions: 'play none none reverse'
          }
        });
      }

      // MARQUEE
      const track = marqueeTrackRef.current;
      if (track) {
        track.innerHTML += track.innerHTML;
        const trackWidth = track.scrollWidth / 2;
        gsap.to(track, {
          x: -trackWidth,
          duration: 22,
          ease: 'none',
          repeat: -1
        });
      }
    }, 200);

    return () => {
      clearTimeout(timer);
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <>
      <style>{`
        *{box-sizing:border-box;margin:0;padding:0}
        :root{--black:#0a0a0a;--white:#ffffff;--gray:#f5f5f5}
        html{scroll-behavior:smooth}
        body{font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',system-ui,sans-serif;background:var(--white);color:var(--black);overflow-x:hidden}
        img{display:block;width:100%;height:100%;object-fit:cover}

        /* NAV */
        .nav{position:fixed;top:0;left:0;width:100%;z-index:200;pointer-events:none}
        .nav__inner{max-width:1280px;margin:0 auto;padding:24px 40px;display:flex;align-items:center;justify-content:space-between}
        .nav a,.nav button,.nav span{pointer-events:auto;color:var(--black);text-decoration:none;font-size:13px;font-weight:600;letter-spacing:0.05em}
        .nav__logo{font-size:20px;font-weight:800;color:var(--black)}
        .nav__links{display:flex;gap:40px}
        .nav__cta{border:1px solid var(--black);padding:10px 22px;background:transparent;cursor:pointer;font-size:11px;letter-spacing:0.12em;font-weight:700}

        /* HERO */
        .hero{position:relative;height:380vh;background:var(--white)}
        .hero__sticky{position:sticky;top:0;height:100vh;overflow:hidden}
        .hero__scene{position:absolute;inset:0;transform-origin:50% 50%;will-change:transform}
        .hero__wordmark{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;pointer-events:none;user-select:none;z-index:2}
        .hero__wordmark span{font-size:12vw;font-weight:900;line-height:1;letter-spacing:-0.04em;color:var(--black)}
        .hero__img{position:absolute;overflow:hidden;z-index:1}
        .hero__after{position:absolute;inset:0;background:var(--black);display:flex;align-items:center;justify-content:center;flex-direction:column;opacity:0;pointer-events:none;z-index:10}
        .hero__after h1{font-size:13vw;font-weight:900;color:var(--white);line-height:0.85;letter-spacing:-0.04em;text-align:center}
        .hero__after h1.dim{color:rgba(255,255,255,0.15)}

        /* CREATIVE */
        .creative{background:var(--black);padding:140px 40px;text-align:center;overflow:hidden;position:relative}
        .creative h1{font-size:clamp(60px,11vw,160px);font-weight:900;color:var(--white);line-height:0.85;letter-spacing:-0.04em}
        .creative h1.dim{color:rgba(255,255,255,0.12)}
        .creative__line{overflow:hidden}
        .creative__word{display:inline-block;transform:translateY(110%)}
        .creative p{margin-top:56px;color:rgba(255,255,255,0.35);font-size:12px;letter-spacing:0.3em;text-transform:uppercase}

        /* WORDS */
        .words{position:relative;height:250vh;background:var(--white)}
        .words__sticky{position:sticky;top:0;height:100vh;display:flex;align-items:center;justify-content:center;padding:0 40px}
        .words__text{max-width:900px;text-align:center;font-size:clamp(28px,5vw,68px);font-weight:900;line-height:1.15}
        .words__text span{display:inline-block;margin:0 12px 8px 0;color:var(--black);opacity:0.07;transform:translateY(20px)}

        /* STATS */
        .stats{background:var(--white);padding:80px 40px;border-top:1px solid rgba(0,0,0,0.06)}
        .stats__grid{max-width:1100px;margin:0 auto;display:grid;grid-template-columns:repeat(2,1fr);gap:48px}
        .stat{text-align:center;opacity:0;transform:translateY(40px)}
        .stat__val{font-size:clamp(28px,5vw,72px);font-weight:900;letter-spacing:-0.04em;line-height:1.1}
        .stat__label{margin-top:8px;font-size:10px;letter-spacing:0.25em;text-transform:uppercase;color:rgba(0,0,0,0.4)}

        /* EXPERTISE */
        .expertise{background:var(--black);padding:80px 40px 100px}
        .expertise__tag{font-size:10px;letter-spacing:0.3em;text-transform:uppercase;color:rgba(255,255,255,0.3);margin-bottom:16px}
        .expertise__title{font-size:clamp(40px,7vw,96px);font-weight:900;color:var(--white);letter-spacing:-0.04em;margin-bottom:56px}
        .service{border-top:1px solid rgba(255,255,255,0.08);padding:48px 0;display:flex;gap:40px;opacity:0;transform:translateX(-60px);cursor:default;transition:transform 0.3s ease}
        .service:hover{transform:translateX(10px)!important}
        .service__num{font-size:12px;font-family:monospace;color:rgba(255,255,255,0.2);width:48px;flex-shrink:0;padding-top:4px}
        .service__body{flex:1}
        .service__name{font-size:clamp(24px,4vw,52px);font-weight:900;color:var(--white);letter-spacing:-0.03em;margin-bottom:12px}
        .service__desc{font-size:13px;color:rgba(255,255,255,0.38);line-height:1.7;max-width:480px}
        .service__more{display:inline-block;margin-top:20px;font-size:10px;letter-spacing:0.25em;text-transform:uppercase;color:rgba(255,255,255,0.4);text-decoration:none}
        .service__tag{font-size:10px;letter-spacing:0.2em;text-transform:uppercase;color:rgba(255,255,255,0.18);padding-top:4px;white-space:nowrap}

        /* MARQUEE */
        .marquee{background:var(--black);border-top:1px solid rgba(255,255,255,0.05);overflow:hidden;padding:28px 0}
        .marquee__track{display:flex;gap:48px;white-space:nowrap;will-change:transform}
        .marquee__track span{font-size:clamp(40px,7vw,80px);font-weight:900;color:rgba(255,255,255,0.07);letter-spacing:-0.03em;flex-shrink:0}

        /* WORKS — no opacity/transform here; gsap.from handles the animation */
        .works{background:var(--black);padding:60px 40px 80px;border-top:1px solid rgba(255,255,255,0.05)}
        .works__header{display:flex;align-items:flex-end;justify-content:space-between;margin-bottom:56px;flex-wrap:wrap;gap:20px}
        .works__title{font-size:clamp(36px,7vw,96px);font-weight:900;color:var(--white);letter-spacing:-0.04em}
        .works__title span{color:rgba(255,255,255,0.15)}
        .works__all{border:1px solid rgba(255,255,255,0.18);color:rgba(255,255,255,0.5);font-size:10px;letter-spacing:0.2em;text-transform:uppercase;padding:12px 22px;text-decoration:none;transition:all 0.25s}
        .works__all:hover{border-color:var(--white);color:var(--white)}
        .work-item{border-top:1px solid rgba(255,255,255,0.07);padding:28px 0;display:flex;align-items:center;gap:20px;cursor:pointer;position:relative;overflow:hidden;transition:transform 0.25s ease}
        .work-item:hover{transform:translateX(14px)!important}
        .work-item::before{content:'';position:absolute;inset:0;background:rgba(255,255,255,0.02);transform:scaleX(0);transform-origin:left;transition:transform 0.3s ease}
        .work-item:hover::before{transform:scaleX(1)}
        .work__num{font-size:11px;font-family:monospace;color:rgba(255,255,255,0.18);width:36px;flex-shrink:0}
        .work__name{font-size:clamp(20px,3.5vw,48px);font-weight:900;color:var(--white);letter-spacing:-0.03em;flex:1}
        .work__cat{font-size:10px;letter-spacing:0.2em;text-transform:uppercase;color:rgba(255,255,255,0.25)}
        .work__arrow{color:rgba(255,255,255,0.35);font-size:18px;margin-left:12px}

        /* CONTACT */
        .contact{background:var(--black);padding:120px 24px 100px;text-align:center;position:relative;overflow:hidden}
        .contact::before,.contact::after{content:'';position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);border-radius:50%;border:1px solid rgba(255,255,255,0.04);pointer-events:none}
        .contact::before{width:80vw;height:80vw}
        .contact::after{width:50vw;height:50vw;border-color:rgba(255,255,255,0.06)}
        .contact__inner{position:relative;z-index:2;opacity:0;transform:scale(0.85)}
        .contact__eyebrow{font-size:10px;letter-spacing:0.4em;text-transform:uppercase;color:rgba(255,255,255,0.3);margin-bottom:28px}
        .contact__cta{font-size:clamp(36px,8vw,110px);font-weight:900;color:var(--white);letter-spacing:-0.04em;line-height:0.9;margin-bottom:52px}
        .contact__btn{display:inline-block;border:1px solid var(--white);color:var(--white);font-size:11px;letter-spacing:0.25em;text-transform:uppercase;padding:18px 48px;text-decoration:none;transition:background 0.3s,color 0.3s}
        .contact__btn:hover{background:var(--white);color:var(--black)}

        /* FOOTER */
        .footer{background:var(--black);border-top:1px solid rgba(255,255,255,0.05);padding:36px 40px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:20px}
        .footer__logo{font-size:22px;font-weight:900;color:var(--white)}
        .footer__links{display:flex;gap:32px}
        .footer__links a{font-size:10px;letter-spacing:0.2em;text-transform:uppercase;color:rgba(255,255,255,0.3);text-decoration:none;transition:color 0.2s}
        .footer__links a:hover{color:var(--white)}
        .footer__copy{font-size:10px;color:rgba(255,255,255,0.18)}

        /* MODAL */
        .modal{position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.9);display:flex;align-items:center;justify-content:center;z-index:1000;opacity:0;visibility:hidden;transition:opacity 0.3s,visibility 0.3s}
        .modal.active{opacity:1;visibility:visible}
        .modal__content{background:var(--white);max-width:800px;width:90%;max-height:80vh;overflow-y:auto;border-radius:8px;transform:scale(0.9);transition:transform 0.3s}
        .modal.active .modal__content{transform:scale(1)}
        .modal__header{padding:40px;border-bottom:1px solid rgba(0,0,0,0.1)}
        .modal__title{font-size:clamp(28px,4vw,48px);font-weight:900;color:var(--black);letter-spacing:-0.03em;margin-bottom:16px}
        .modal__category{font-size:12px;letter-spacing:0.2em;text-transform:uppercase;color:rgba(0,0,0,0.5)}
        .modal__body{padding:40px}
        .modal__description{font-size:16px;line-height:1.7;color:rgba(0,0,0,0.8);margin-bottom:32px}
        .modal__details{display:grid;grid-template-columns:repeat(2,1fr);gap:24px;margin-bottom:32px}
        .modal__detail h4{font-size:12px;letter-spacing:0.2em;text-transform:uppercase;color:rgba(0,0,0,0.5);margin-bottom:8px}
        .modal__detail p{font-size:14px;color:var(--black)}
        .modal__close{position:absolute;top:20px;right:20px;width:40px;height:40px;background:transparent;border:none;cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:24px;color:var(--black)}
        .modal__close:hover{background:rgba(0,0,0,0.05)}
        .modal__footer{padding:20px 40px;border-top:1px solid rgba(0,0,0,0.1);display:flex;justify-content:space-between;align-items:center}
        .modal__link{display:inline-block;border:1px solid var(--black);color:var(--black);font-size:11px;letter-spacing:0.25em;text-transform:uppercase;padding:12px 24px;text-decoration:none;transition:all 0.3s}
        .modal__link:hover{background:var(--black);color:var(--white)}

        /* WEEK MODAL IMAGES */
        .modal__images{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin:24px 0}
        .modal__image{width:100%;height:200px;object-fit:cover;border-radius:8px;transition:transform 0.3s}
        .modal__image:hover{transform:scale(1.05)}
        .modal__topics{margin:16px 0}
        .modal__topics h4{font-size:12px;letter-spacing:0.2em;text-transform:uppercase;color:rgba(0,0,0,0.5);margin-bottom:8px}
        .modal__topics p{font-size:14px;color:var(--black);line-height:1.6}
      `}</style>

      {/* NAVBAR */}
      <nav className="nav">
        <div className="nav__inner">
          <span className="nav__logo">andreev</span>
          <div className="nav__links">
            <a href="#expertise">About</a>
            <a href="#works">Blog</a>
            <a href="#contact">Documentation</a>
          </div>
          <button className="nav__cta">ataiza's blog</button>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero" id="hero">
        <div className="hero__sticky">
          <div className="hero__scene" ref={heroSceneRef}>
            <div className="hero__img" style={{top:'8vh', left:'32%', width:'34vw', height:'28vh'}}>
              <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80&fit=crop" alt="Architecture" />
            </div>
            <div className="hero__img" style={{top:'22vh', left:'4%', width:'24vw', height:'38vh'}}>
              <img src="https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=800&q=80&fit=crop" alt="Cityscape" />
            </div>
            <div className="hero__img" style={{top:'24vh', left:'68%', width:'27vw', height:'34vh'}}>
              <img src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80&fit=crop" alt="Mountain" />
            </div>
            <div className="hero__img" style={{top:'62vh', left:'4%', width:'31vw', height:'30vh'}}>
              <img src="https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=800&q=80&fit=crop" alt="Lake" />
            </div>
            <div className="hero__img" style={{top:'62vh', left:'38%', width:'26vw', height:'30vh'}}>
              <img src="https://images.unsplash.com/photo-1617957718587-60a442884bee?w=800&q=80&fit=crop" alt="Abstract" />
            </div>
            <div className="hero__img" style={{top:'62vh', left:'67%', width:'28vw', height:'30vh'}}>
              <img src="https://images.unsplash.com/photo-1448375240586-882707db888b?w=800&q=80&fit=crop" alt="Forest" />
            </div>
            <div className="hero__wordmark">
              <span>name</span>
            </div>
          </div>
          <div className="hero__after" ref={heroAfterRef}>
            <h1>edit</h1>
            <h1 className="dim">role</h1>
          </div>
        </div>
      </section>

      {/* CREATIVE DEVELOPER */}
      <section className="creative" id="creative" ref={creativeSectionRef}>
        <div className="creative__line">
          <h1><span className="creative__word">edit</span></h1>
        </div>
        <div className="creative__line">
          <h1 className="dim"><span className="creative__word">role</span></h1>
        </div>
        <p>edit mo digdi su sentence or ano</p>
      </section>

      {/* WORD REVEAL */}
      <section className="words" id="words" ref={wordsSectionRef}>
        <div className="words__sticky">
          <p className="words__text" ref={wordTextRef}>
            <span>edit</span> <span>digdi</span> <span>kung</span> <span>ano</span> <span>pa</span> <span>man</span> <span>dawa,</span> <span>ano,</span> <span>and</span> <span>all</span> <span>edit</span> <span>edit.</span>
          </p>
        </div>
      </section>

      {/* STATS */}
      <section className="stats" id="stats" ref={statsSectionRef}>
        <div className="stats__grid">
          <div className="stat"><div className="stat__val">February<br/>23, 2026</div><div className="stat__label">Start Date</div></div>
          <div className="stat"><div className="stat__val">May<br/>12, 2026</div><div className="stat__label">End Date</div></div>
        </div>
      </section>

      {/* EXPERTISE */}
      <section className="expertise" id="expertise" ref={expertiseSectionRef}>
        <p className="expertise__tag">Expertise</p>
        <h2 className="expertise__title">WHAT I DO</h2>
        {weeksData.map((week) => (
          <div 
            className="service" 
            key={week.id}
            onClick={() => openWeekModal(week)}
            style={{cursor: 'pointer'}}
          >
            <div className="service__num">{week.id}</div>
            <div className="service__body">
              <div className="service__name">{week.name}</div>
              <div className="service__desc">Beautiful, purposeful design that goes beyond aesthetics - intuitive user experiences crafted to engage your audience, elevate your brand, and drive action.</div>
              <a href="#" className="service__more" onClick={(e) => e.stopPropagation()}>Learn more ^</a>
            </div>
            <div className="service__tag">{week.category}</div>
          </div>
        ))}
      </section>

      {/* MARQUEE */}
      <section className="marquee" id="marquee">
        <div className="marquee__track" ref={marqueeTrackRef}>
          <span>CREATIVE</span><span>•</span>
          <span>DEVELOPER</span><span>•</span>
          <span>DESIGNER</span><span>•</span>
          <span>HOSTING</span><span>•</span>
          <span>HARDWARE</span><span>•</span>
          <span>SOFTWARE</span><span>•</span>
        </div>
      </section>

      {/* WORKS */}
      <section className="works" id="works" ref={worksSectionRef}>
        <div className="works__header">
          <h2 className="works__title">SELECTED <span>WORKS</span></h2>
          <a href="#" className="works__all">VIEW ALL WORKS</a>
        </div>
        {worksData.map((work) => (
          <div 
            className="work-item" 
            key={work.id}
            onClick={() => openModal(work)}
            style={{cursor: 'pointer'}}
          >
            <div className="work__num">{work.id}</div>
            <div className="work__name">{work.name}</div>
            <div className="work__cat">{work.category}</div>
            <div className="work__arrow">^</div>
          </div>
        ))}
      </section>

      {/* CONTACT */}
      <section className="contact" id="contact" ref={contactSectionRef}>
        <div className="contact__inner" ref={contactInnerRef}>
          <p className="contact__eyebrow">Let's work together</p>
          <h2 className="contact__cta">VIEW MY PORTFOLIO</h2>
          <a href="mailto:hello@devian.studio" className="contact__btn">Portfolio</a> 
          {/* edit here yung link ng portfolio mo */}
        </div>
      </section>

      {/* WORKS MODAL */}
      {isModalOpen && selectedWork && (
        <div className={`modal ${isModalOpen ? 'active' : ''}`} onClick={closeModal}>
          <div className="modal__content" onClick={(e) => e.stopPropagation()}>
            <button className="modal__close" onClick={closeModal}>×</button>
            <div className="modal__header">
              <h2 className="modal__title">{selectedWork.name}</h2>
              <p className="modal__category">{selectedWork.category}</p>
            </div>
            <div className="modal__body">
              <p className="modal__description">{selectedWork.description}</p>
              <div className="modal__details">
                <div className="modal__detail">
                  <h4>Client</h4>
                  <p>{selectedWork.client}</p>
                </div>
                <div className="modal__detail">
                  <h4>Duration</h4>
                  <p>{selectedWork.duration}</p>
                </div>
                <div className="modal__detail">
                  <h4>Technologies</h4>
                  <p>{selectedWork.technologies}</p>
                </div>
                <div className="modal__detail">
                  <h4>Role</h4>
                  <p>{selectedWork.role}</p>
                </div>
              </div>
            </div>
            <div className="modal__footer">
              <a href={selectedWork.link} className="modal__link" target="_blank" rel="noopener noreferrer">
                VIEW PROJECT
              </a>
              <button className="modal__link" onClick={closeModal}>
                CLOSE
              </button>
            </div>
          </div>
        </div>
      )}

      {/* WEEK MODAL */}
      {isWeekModalOpen && selectedWeek && (
        <div className={`modal ${isWeekModalOpen ? 'active' : ''}`} onClick={closeWeekModal}>
          <div className="modal__content" onClick={(e) => e.stopPropagation()}>
            <button className="modal__close" onClick={closeWeekModal}>×</button>
            <div className="modal__header">
              <h2 className="modal__title">{selectedWeek.name}</h2>
              <p className="modal__category">{selectedWeek.category}</p>
            </div>
            <div className="modal__body">
              <p className="modal__description">{selectedWeek.description}</p>
              
              <div className="modal__images">
                {selectedWeek.images.map((image, index) => (
                  <img 
                    key={index}
                    src={image} 
                    alt={`${selectedWeek.name} - Image ${index + 1}`}
                    className="modal__image"
                  />
                ))}
              </div>

              <div className="modal__topics">
                <h4>Topics Covered</h4>
                <p>{selectedWeek.topics}</p>
              </div>

              <div className="modal__details">
                <div className="modal__detail">
                  <h4>Duration</h4>
                  <p>{selectedWeek.duration}</p>
                </div>
                <div className="modal__detail">
                  <h4>Instructor</h4>
                  <p>{selectedWeek.instructor}</p>
                </div>
                <div className="modal__detail" style={{gridColumn: '1 / -1'}}>
                  <h4>Learning Outcomes</h4>
                  <p>{selectedWeek.outcomes}</p>
                </div>
              </div>
            </div>
            <div className="modal__footer">
              <button className="modal__link" onClick={closeWeekModal}>
                CLOSE
              </button>
            </div>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className="footer">
        <span className="footer__logo">dreev</span>
        <div className="footer__links">
          <a href="#">Twitter</a>
          <a href="#">GitHub</a>
          <a href="#">LinkedIn</a>
        </div>
        <span className="footer__copy"> 2025 dreev. All rights reserved.</span>
      </footer>
    </>
  );
};

export default DevianPortfolio;