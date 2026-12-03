import React from 'react';
import SpecimenForm from '../SpecimenForm';
import { useSpecimenUrl } from '../../hooks/useSpecimenUrl';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

interface AddSpecimenViewProps {
  onSubmit: (data: any) => void;
}

const AddSpecimenView: React.FC<AddSpecimenViewProps> = ({ onSubmit }) => {
  const { navigateToGallery } = useSpecimenUrl();
  useDocumentTitle('Add Specimen');

  return (
    <SpecimenForm
      onSubmit={onSubmit}
      onCancel={navigateToGallery}
    />
  );
};

export default AddSpecimenView;
