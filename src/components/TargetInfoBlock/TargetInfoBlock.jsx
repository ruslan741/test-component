import { useState, useEffect } from 'react';
import './TargetInfoBlock.css';

// В рамках одного компонента JSON оставил в этой же папке
import sectionsData from './data.json';

const TargetInfoBlock = () => {
  const [sections, setSections] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = () => {
      try {
        setSections(sectionsData.sections);
        setLoading(false);
      } catch (error) {
        console.error('Ошибка', error);
        setLoading(false);
      }
    };

    setTimeout(loadData, 500);
  }, []);

  // Обработчик
  const handleCheckboxChange = (sectionId, checkboxId) => {
    setSections(prevSections => 
      prevSections.map(section => 
        section.id === sectionId 
          ? {
              ...section,
              checkboxes: section.checkboxes.map(checkbox =>
                checkbox.id === checkboxId
                  ? { ...checkbox, checked: !checkbox.checked }
                  : checkbox
              )
            }
          : section
      )
    );
  };

  // Подсчет
  const getSectionCheckedCount = (checkboxes) => {
    return checkboxes.filter(checkbox => checkbox.checked).length;
  };

  if (loading) {
    return <div className="loading">Загрузка данных...</div>;
  }

  return (
    <div className="checkbox-counter">
      {/* Не уверен корректно ли представлять этот компонент как табличный, но как я понимаю разделов может быть больше одного */}
      
        <h2 className="stats-title">Общая информация</h2>
        <table className="stats-table">
          <thead>
            <tr>
              <th>Количество</th>
              <th>Раздел</th>
            </tr>
          </thead>
          <tbody>
            {sections.map(section => (
              <tr key={section.id} className="stats-map">
                <td>{getSectionCheckedCount(section.checkboxes)}</td>
                <td>{section.categoryName}</td>
              </tr>
            ))}
          </tbody>
        </table>
     

      {/* Чекбоксы */}
      <div className="checkboxes-section"> 
        {sections.map(section => (
          <div key={section.id} className="section-group">
            <h3 className="section-group-title">{section.name}</h3>
            
            {section.checkboxes.map(checkbox => (
              <div key={checkbox.id} className="checkbox-item">
                <input
                  type="checkbox"
                  id={`checkbox-${checkbox.id}`}
                  checked={checkbox.checked}
                  onChange={() => handleCheckboxChange(section.id, checkbox.id)}
                />
                <label htmlFor={`checkbox-${checkbox.id}`}>
                  {checkbox.label}
                </label>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default TargetInfoBlock;