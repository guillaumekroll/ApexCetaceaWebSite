import { useEffect, useState } from 'react';
import { ContentContext, defaultContent } from './content';

export default function ContentProvider({ children }) {
  const [content, setContent] = useState(defaultContent);

  useEffect(() => {
    fetch('/api/content.php')
      .then(res => (res.ok ? res.json() : Promise.reject(new Error(`HTTP ${res.status}`))))
      .then(data => setContent({ ...defaultContent, ...data }))
      .catch(err => console.warn('Contenu par défaut affiché, API indisponible :', err.message));
  }, []);

  return <ContentContext value={content}>{children}</ContentContext>;
}
