import { FC, ChangeEvent, useRef, useState } from 'react';
import type { DataPoint } from '../types';
import { LABELS } from '../constants';
import { parseCSVFile, handleZipFile } from '../utils/fileParser';

interface UploadButtonProps {
  onDataParsed: (data: DataPoint[]) => void;
}

const UploadButton: FC<UploadButtonProps> = ({ onDataParsed }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [fileName, setFileName] = useState<string>(LABELS.NO_FILE);

  const handleFileUpload = async (
    event: ChangeEvent<HTMLInputElement>,
  ): Promise<void> => {
    const file = event.target.files?.[0];
    if (!file) return;

    setFileName(file.name);
    const fileNameLower = file.name.toLowerCase();

    if (fileNameLower.endsWith('.zip')) {
      await handleZipFile(file, onDataParsed);
      return;
    }

    if (fileNameLower.endsWith('.csv')) {
      await parseCSVFile(file, onDataParsed);
      return;
    }

    console.error('Unsupported file type.');
  };

  const handleClick = (): void => {
    fileInputRef.current?.click();
  };

  return (
    <div className="mb-2 w-full">
      <input
        type="file"
        accept=".csv, .zip"
        onChange={handleFileUpload}
        ref={fileInputRef}
        className="hidden"
      />
      <div className="flex w-full">
        <div
          onClick={handleClick}
          className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded cursor-pointer text-center"
        >
          {LABELS.CHOOSE_FILE}
        </div>
        <div className="flex-1 py-2 px-4 flex items-center justify-center">
          <span className="text-white">{fileName}</span>
        </div>
      </div>
    </div>
  );
};

export default UploadButton;
