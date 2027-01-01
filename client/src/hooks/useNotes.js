import { useState, useEffect } from 'react';
import { notesService } from '../api/services/notesService';

export const useNotes = (subject) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let current = true;
    const controller = new AbortController();
    const fetchNotes = async () => {
      try {
        setLoading(true);
        setError(null);
        // data.data is the actual payload from our API format: {success: true, data: { ... }}
        const response = await notesService.getNotesBySubject(subject, controller.signal);
        if (!current) return;
        // Older published sections can still contain the header's outer quote marks.
        const notes = response.data;
        setData({
          ...notes,
          sections: notes.sections.map((section) => ({
            ...section,
            title: section.title.replace(/^(["'])([\s\S]*)\1$/, '$2'),
          })),
        });
      } catch (err) {
        if (!current || controller.signal.aborted) return;
        setError(err.response?.data?.message || err.message || 'Failed to fetch notes');
      } finally {
        if (current) setLoading(false);
      }
    };

    if (subject) {
      fetchNotes();
    }
    return () => { current = false; controller.abort(); };
  }, [subject]);

  return { data, loading, error };
};


// The numbers shown on the Notes list page, by subject slug: { os: { sectionCount, topicCount, readMinutes, lastChecked }, ... }.
// They are only for display, so a failed load shows nothing instead of an error.
export const useNotesSummary = () => {
  const [stats, setStats] = useState(null);
  useEffect(() => {
    notesService.getNotesSummary()
      .then((res) => setStats(Object.fromEntries((res.data || []).map((n) => [n.subjectSlug, n]))))
      .catch(() => setStats({}));
  }, []);
  return stats;
};
