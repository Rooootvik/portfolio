import Head from 'next/head';
import Hero from '../components/Hero';
import About from '../components/About';
import Projects from '../components/Projects';
import Skills from '../components/Skills';
import Experience from '../components/Experience';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

export default function Home({ theme }) {
  return (
    <>
      <Head>
        <title>Rutvik Waghmare — AI Engineer</title>
      </Head>
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Experience />
        <Contact />
        <Footer />
      </main>
    </>
  );
}

export async function getStaticProps() {
  return { props: {} };
}