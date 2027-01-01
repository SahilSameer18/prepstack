import ReadingText from '../../components/learning/ReadingText';
import NotesCodeBlock from './NotesCodeBlock';

export default function NotesText(props) {
  return <ReadingText {...props} codeComponent={NotesCodeBlock} />;
}
