import React from 'react';
import { Document, Page, Text, View, StyleSheet, Font } from '@react-pdf/renderer';
import layouts from '../../data/resume/templateLayouts.json';
import { documentLine } from '../../data/resume/resumeDocument';

Font.registerHyphenationCallback(word => [word]);
const styles = StyleSheet.create({
  page: { paddingTop: 38, paddingHorizontal: 42, paddingBottom: 40, color: '#191919', lineHeight: 1.25 },
  header: { marginBottom: 9 },
  name: { lineHeight: 1.15, marginBottom: 8 },
  contact: { fontSize: 10, lineHeight: 1.4 },
  section: { marginTop: 18 },
  heading: { lineHeight: 1.2, borderBottomColor: '#5a5a5a', paddingBottom: 4, marginBottom: 7 },
  entry: { marginTop: 3, marginBottom: 3 },
  datedEntry: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between', gap: 10 },
  datedTitle: { flex: 1 },
  date: { fontSize: 10, textAlign: 'right' },
  entryTitle: { lineHeight: 1.35 },
  entryDetail: { fontSize: 10, lineHeight: 1.35, marginTop: 2, color: '#383838' },
  line: { marginTop: 3 },
  bullet: { flexDirection: 'row', marginTop: 5 },
  bulletMark: { width: 11 },
  bulletText: { flex: 1 },
  foot: { position: 'absolute', bottom: 18, left: 42, right: 42, fontFamily: 'Helvetica', fontSize: 7.5, color: '#606060', textAlign: 'center' },
});

// Filled PDF examples, not editable templates or claims of real hiring outcomes.
export default function ResumeExamplePDF({ example, family = 'classic' }) {
  const layout = layouts[family] || layouts.classic;
  const bold = { fontFamily: layout.boldFont };
  // More sections need tighter paragraph spacing, never smaller body text.
  const compact = example.sections.length > 4;
  return <Document title={`${example.name} - fictional resume example`} author="PrepStack">
    <Page size="A4" style={[styles.page, { fontFamily: layout.font, fontSize: layout.bodySize, lineHeight: compact ? 1.2 : 1.35 }]}>
      <View style={[styles.header, { textAlign: layout.centerHeader ? 'center' : 'left' }]}>
        <Text style={[styles.name, bold, { fontSize: layout.nameSize }]}>{example.name}</Text>
        <Text style={styles.contact}>{example.contact.split(' | ').slice(0, 3).join('  |  ')}</Text>
        <Text style={styles.contact}>{example.contact.split(' | ').slice(3).join('  |  ')}</Text>
      </View>
      {example.sections.map(section => <View key={section.title} style={[styles.section, compact ? { marginTop: 10 } : {}]}>
        <Text style={[styles.heading, bold, { fontSize: layout.headingSize, borderBottomWidth: layout.ruleWidth }]} minPresenceAhead={50}>{layout.uppercaseHeadings ? section.title.toUpperCase() : section.title}</Text>
        {section.lines.map((line, index) => {
          const item = documentLine(line, section.title);
          if (item.type === 'bullet') return <View key={index} style={[styles.bullet, compact ? { marginTop: 3 } : {}]} wrap={false}><Text style={styles.bulletMark}>•</Text><Text style={styles.bulletText}>{item.text}</Text></View>;
          if (item.type === 'entry' && section.title !== 'Projects') return <View key={index} style={[styles.entry, styles.datedEntry]} wrap={false}><Text style={[styles.datedTitle, bold]}>{item.text}</Text><Text style={styles.date}>{item.detail}</Text></View>;
          if (item.type === 'entry') return <View key={index} style={styles.entry} wrap={false}><Text style={[styles.entryTitle, bold]}>{item.text}</Text><Text style={styles.entryDetail}>{item.detail}</Text></View>;
          return <Text key={index} style={styles.line} wrap={false}>{item.text}</Text>;
        })}
      </View>)}
      <Text fixed style={styles.foot}>Fictional example. Replace all personal details and claims with your own. PrepStack / v1.0</Text>
    </Page>
  </Document>;
}
