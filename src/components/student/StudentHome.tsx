import React from 'react';
import { useApp } from '../../context/AppContext';
import { KindergartenHub } from './KindergartenHub';
import { PrimarySchoolHub } from './PrimarySchoolHub';
import { MiddleSchoolHub } from './MiddleSchoolHub';
import { HighSchoolHub } from './HighSchoolHub';
import { getDevelopmentalBand } from '../../utils/curriculumUtils';

export const StudentHome: React.FC = () => {
  const { activeStudent } = useApp();

  const band = getDevelopmentalBand(activeStudent.gradeLevel);

  // Distinct, differentiated learning ecosystems tailored for each developmental tier
  switch (band) {
    case 'pre-primary':
      return <KindergartenHub />;
    case 'primary':
      return <PrimarySchoolHub />;
    case 'middle-school':
      return <MiddleSchoolHub />;
    case 'high-school':
      return <HighSchoolHub />;
    default:
      return <PrimarySchoolHub />;
  }
};
