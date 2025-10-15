import Text from '../components/Text';
import Seo from '../components/Seo';

const About: React.FC = () => {
  return (
    <>
      <Seo 
        title="О нас"
        description="Простое приложение для заметок"
      />
      
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <Text variant="h1" className="text-center mb-8">
          О приложении
        </Text>
        
        <div className="bg-white rounded-xl shadow-lg p-8">
          <Text variant="body" className="text-gray-700">
            Сайт для создания и управления заметками.
          </Text>
        </div>
      </div>
    </>
  );
};

export default About;