import type { FeedbackState } from '../../types/opening';

interface Props {
  feedback: FeedbackState;
}

export default function MoveFeedback({ feedback }: Props) {
  if (!feedback.type) return null;

  const isCorrect = feedback.type === 'correct';

  return (
    <div
      className={`
        absolute top-2 left-1/2 -translate-x-1/2 z-20 px-4 py-2 rounded-lg font-semibold text-sm shadow-lg
        transition-all duration-200
        ${isCorrect
          ? 'bg-green-500/90 text-white'
          : 'bg-red-500/90 text-white'
        }
      `}
    >
      {isCorrect ? '✓ ' : '✗ '}{feedback.message}
    </div>
  );
}
