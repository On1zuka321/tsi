import { useState } from 'react';
import Text from '../components/Text';
import Button from '../components/Button';
import Seo from '../components/Seo';
import type { Note } from '../types/Note'

const Home: React.FC = () => {
  const [notes, setNotes] = useState<Note[]>([]);
  const [newNoteTitle, setNewNoteTitle] = useState('');
  const [newNoteContent, setNewNoteContent] = useState('');
  const [isCreating, setIsCreating] = useState(false);

  const addNote = () => {
    if (!newNoteTitle.trim() || !newNoteContent.trim()) return;

    const newNote: Note = {
      id: Date.now().toString(),
      title: newNoteTitle,
      content: newNoteContent,
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0]
    };

    setNotes(prev => [newNote, ...prev]);
    setNewNoteTitle('');
    setNewNoteContent('');
    setIsCreating(false);
  };

  const deleteNote = (id: string) => {
    setNotes(prev => prev.filter(note => note.id !== id));
  };

  return (
    <>
      <Seo 
        title="Главная"
        description="Создавайте и управляйте вашими заметками"
      />
      
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="text-center mb-8">
          <Text variant="h1" className="mb-4">
            Мои заметки
          </Text>
          
          {!isCreating ? (
            <Button 
              variant="primary" 
              onClick={() => setIsCreating(true)}
            >
              Новая заметка
            </Button>
          ) : (
            <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-lg p-6 border-2 border-blue-200">
              <Text variant="h2" className="mb-4">Создать заметку</Text>
              
              <div className="space-y-4">
                <div>
                  <input
                    type="text"
                    value={newNoteTitle}
                    onChange={(e) => setNewNoteTitle(e.target.value)}
                    placeholder="Заголовок..."
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                  />
                </div>
                
                <div>
                  <textarea
                    value={newNoteContent}
                    onChange={(e) => setNewNoteContent(e.target.value)}
                    placeholder="Текст заметки..."
                    rows={4}
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 resize-none"
                  />
                </div>
                
                <div className="flex space-x-3">
                  <Button 
                    variant="primary" 
                    onClick={addNote}
                    disabled={!newNoteTitle.trim() || !newNoteContent.trim()}
                    className="flex-1"
                  >
                     Сохранить
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={() => setIsCreating(false)}
                    className="flex-1"
                  >
                     Отмена
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {notes.map(note => (
            <div 
              key={note.id} 
              className="bg-white rounded-xl shadow-lg p-6 border-2 border-gray-100 hover:shadow-xl transition-all duration-300"
            >
              <div className="flex justify-between items-start mb-3">
                <Text variant="h3" className="flex-1 mr-2">{note.title}</Text>
                <button
                  onClick={() => deleteNote(note.id)}
                  className="text-red-500 hover:text-red-700 transition-colors"
                >
                  🗑️
                </button>
              </div>
              
              <Text variant="body" className="text-gray-700 whitespace-pre-line mb-4">
                {note.content}
              </Text>
              
              <Text variant="small" className="text-gray-500">
                📅 {note.createdAt}
              </Text>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Home;