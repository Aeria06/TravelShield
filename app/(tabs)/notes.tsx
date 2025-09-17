import React, { useState } from 'react';
import { colors } from '../../components/colors';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  SafeAreaView,
  StatusBar,
  Alert,
} from 'react-native';
import { FileText, Plus, Trash2 } from 'lucide-react-native';

interface Note {
  id: string;
  text: string;
  timestamp: Date;
}

export default function NotesScreen() {
  const [noteText, setNoteText] = useState('');
  const [notes, setNotes] = useState<Note[]>([]);

  const addNote = () => {
    if (!noteText.trim()) {
      Alert.alert('Error', 'Please enter a note before adding');
      return;
    }

    const newNote: Note = {
      id: Date.now().toString(),
      text: noteText.trim(),
      timestamp: new Date(),
    };

    setNotes([newNote, ...notes]);
    setNoteText('');
  };

  const deleteNote = (id: string) => {
    Alert.alert(
      'Delete Note',
      'Are you sure you want to delete this note?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => setNotes(notes.filter(note => note.id !== id)),
        },
      ]
    );
  };

  const formatTimestamp = (timestamp: Date) => {
    return timestamp.toLocaleDateString() + ' ' + 
           timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const renderNote = ({ item }: { item: Note }) => (
    <View style={styles.noteItem}>
      <View style={styles.noteContent}>
        <Text style={styles.noteText}>{item.text}</Text>
        <Text style={styles.noteTimestamp}>{formatTimestamp(item.timestamp)}</Text>
      </View>
      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => deleteNote(item.id)}
      >
        <Trash2 color="#EF4444" size={20} />
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <FileText color="#2563EB" size={24} />
          <Text style={styles.headerTitle}>Travel Notes</Text>
        </View>
        <Text style={styles.headerSubtitle}>
          {notes.length} {notes.length === 1 ? 'note' : 'notes'}
        </Text>
      </View>

      {/* Add Note Section */}
      <View style={styles.addNoteSection}>
        <Text style={styles.sectionTitle}>Add New Note</Text>
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.textInput}
            value={noteText}
            onChangeText={setNoteText}
            placeholder="Write your travel observation, safety tip, or reminder..."
            placeholderTextColor="#9CA3AF"
            multiline
            numberOfLines={3}
          />
          <TouchableOpacity style={styles.addButton} onPress={addNote}>
            <Plus color="#FFFFFF" size={20} />
            <Text style={styles.addButtonText}>Add Note</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Notes List */}
      <View style={styles.notesSection}>
        <Text style={styles.sectionTitle}>Your Notes</Text>
        {notes.length === 0 ? (
          <View style={styles.emptyState}>
            <FileText color="#9CA3AF" size={48} />
            <Text style={styles.emptyStateText}>No notes yet</Text>
            <Text style={styles.emptyStateSubtext}>
              Add your first travel note to keep track of important information
            </Text>
          </View>
        ) : (
          <FlatList
            data={notes}
            keyExtractor={(item) => item.id}
            renderItem={renderNote}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.notesList}
          />
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.light,
    padding: 0,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#3a7ca5',
    borderBottomWidth: 2,
    borderBottomColor: colors.accent2,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    shadowColor: colors.dark,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: colors.dark,
    marginLeft: 12,
    letterSpacing: 1,
  },
  headerSubtitle: {
    fontSize: 15,
    color: colors.accent2,
    fontWeight: '600',
    letterSpacing: 0.5,
  },
  addNoteSection: {
    backgroundColor: colors.accent1,
    padding: 20,
    marginTop: 16,
    marginHorizontal: 16,
    borderRadius: 20,
    shadowColor: colors.dark,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  sectionTitle: {
    fontSize: 16,
    color: colors.accent2,
    marginBottom: 14,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  inputContainer: {
    marginBottom: 8,
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 8,
  },
  textInput: {
    borderWidth: 2,
    borderColor: colors.accent2,
    borderRadius: 14,
    padding: 14,
    fontSize: 16,
    backgroundColor: colors.light,
    color: colors.dark,
    textAlignVertical: 'top',
    minHeight: 80,
    marginBottom: 0,
    flex: 1,
    shadowColor: colors.dark,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  addButton: {
    backgroundColor: colors.accent2,
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
    shadowColor: colors.dark,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 2,
    elevation: 2,
  },
  addButtonText: {
    color: colors.light,
    fontSize: 15,
    fontWeight: '700',
    marginLeft: 8,
    letterSpacing: 0.5,
  },
  notesSection: {
    flex: 1,
    padding: 16,
    marginTop: 8,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 48,
    backgroundColor: colors.accent1,
    borderRadius: 20,
    marginTop: 16,
    marginHorizontal: 16,
    shadowColor: colors.dark,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  emptyStateText: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.accent2,
    marginTop: 16,
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  emptyStateSubtext: {
    fontSize: 15,
    color: colors.dark,
    textAlign: 'center',
    maxWidth: 280,
    opacity: 0.7,
  },
  notesList: {
    paddingBottom: 20,
    gap: 12,
  },
  noteItem: {
    backgroundColor: colors.light,
    borderRadius: 18,
    padding: 18,
    marginBottom: 0,
    flexDirection: 'row',
    alignItems: 'flex-start',
    shadowColor: colors.dark,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
    borderWidth: 1,
    borderColor: colors.accent1,
  },
  noteContent: {
    flex: 1,
    marginRight: 12,
  },
  noteText: {
    fontSize: 16,
    color: colors.dark,
    lineHeight: 22,
    marginBottom: 8,
    fontWeight: '500',
    letterSpacing: 0.2,
  },
  noteTimestamp: {
    fontSize: 13,
    color: colors.accent2,
    opacity: 0.7,
    fontWeight: '400',
  },
  deleteButton: {
    padding: 6,
    backgroundColor: colors.accent1,
    borderRadius: 8,
    alignSelf: 'flex-start',
    marginLeft: 8,
    shadowColor: colors.dark,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 2,
    elevation: 2,
  },
});
