import Link from 'next/link';
import ArticleHero from '@/components/ArticleHero';
import NeuralNetAnimation from '@/components/animations/NeuralNetAnimation';
import s from './page.module.css';

const HERO = {
  eyebrow: '№ 03 · In the editor’s drawer · Sketch',
  title: 'How a neural network <em>learns.</em>',
  deck:
    'Watch a single number become a thousand, become a guess, become a regret, become a slightly <em>better</em> guess. Coming soon. Currently in scenes.',
  badge: 'Preview · <b>training</b>',
  accent: 'blue' as const,
};

const PLANNED_SCENES = [
  'One <em>neuron</em> · weights, bias, the dot product',
  'A layer · why <em>many</em> neurons make the difference',
  'Forward pass · numbers flow <em>left to right</em>',
  'The <em>loss</em> · how wrong are we, exactly?',
  'Backpropagation · blame, divided <em>fairly</em>',
  'Gradient descent · rolling downhill, <em>carefully</em>',
  'Watching MNIST learn · from <em>scribble</em> to digit',
];

export default function NeuralNetworksPage() {
  return (
    <ArticleHero {...HERO} animation={<NeuralNetAnimation />}>
      <div className={s.toc}>
        <h4>Planned scenes</h4>
        <ol>
          {PLANNED_SCENES.map((scene, i) => (
            <li key={i} dangerouslySetInnerHTML={{ __html: scene }} />
          ))}
        </ol>
      </div>
      <Link href="/" className={s.back}>← Back to the index</Link>
    </ArticleHero>
  );
}
