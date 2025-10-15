import { Helmet } from 'react-helmet';

interface SeoProps {
  title: string;
  description: string;
  keywords?: string;
}

const Seo: React.FC<SeoProps> = ({
  title,
  description,
  keywords = 'заметки, карточки, менеджер, организация'
}) => {
  const fullTitle = `${title} | Заметки`;
  
  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
    </Helmet>
  );
};

export default Seo;