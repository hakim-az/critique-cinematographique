import { useState, type ChangeEvent, type FormEvent } from "react";
import {
  Film,
  User,
  Calendar,
  FileText,
  Plus,
  AlertCircle,
} from "lucide-react";

/** Movie data sent to parent */
interface NewMovie {
  title: string;
  year: number;
  director: string;
  description: string;
}

/** Validation errors */
interface FormErrors {
  title?: string;
  year?: string;
  director?: string;
  description?: string;
}

/** Component props */
interface IProps {
  onAddMovie: (movie: NewMovie) => void;
}

export default function MovieForm({ onAddMovie }: IProps) {
  const [formData, setFormData] = useState<NewMovie>({
    title: "",
    year: new Date().getFullYear(),
    director: "",
    description: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: name === "year" ? Number(value) : value,
    }));
  };

  const validateForm = (): FormErrors => {
    const newErrors: FormErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = "Le titre est requis";
    }

    if (!formData.director.trim()) {
      newErrors.director = "Le réalisateur est requis";
    }

    if (!formData.description.trim()) {
      newErrors.description = "La description est requise";
    }

    if (formData.year < 1900 || formData.year > 2100) {
      newErrors.year = "L'année doit être entre 1900 et 2100";
    }

    return newErrors;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const newErrors = validateForm();

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    onAddMovie(formData);

    setFormData({
      title: "",
      year: new Date().getFullYear(),
      director: "",
      description: "",
    });

    setErrors({});
  };

  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
      {/* Header */}
      <div className="bg-linear-to-r from-purple-600 to-indigo-600 px-6 py-5">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-white/20 rounded-lg">
            <Film className="text-white" size={24} />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">Ajouter un film</h2>
            <p className="text-purple-100 text-sm">
              Partagez votre film préféré avec la communauté
            </p>
          </div>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="p-6 space-y-5">
        {/* Title Field */}
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
            <Film size={16} className="text-purple-600" />
            Titre du film
          </label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Ex: Inception"
            className={`w-full px-4 py-3 rounded-lg border transition-all duration-200 ${
              errors.title
                ? "border-red-300 bg-red-50 focus:border-red-500 focus:ring-2 focus:ring-red-200"
                : "border-gray-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-200"
            } outline-none`}
          />
          {errors.title && (
            <div className="flex items-center gap-2 text-red-600 text-sm">
              <AlertCircle size={14} />
              <span>{errors.title}</span>
            </div>
          )}
        </div>

        {/* Director Field */}
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
            <User size={16} className="text-purple-600" />
            Réalisateur
          </label>
          <input
            type="text"
            name="director"
            value={formData.director}
            onChange={handleChange}
            placeholder="Ex: Christopher Nolan"
            className={`w-full px-4 py-3 rounded-lg border transition-all duration-200 ${
              errors.director
                ? "border-red-300 bg-red-50 focus:border-red-500 focus:ring-2 focus:ring-red-200"
                : "border-gray-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-200"
            } outline-none`}
          />
          {errors.director && (
            <div className="flex items-center gap-2 text-red-600 text-sm">
              <AlertCircle size={14} />
              <span>{errors.director}</span>
            </div>
          )}
        </div>

        {/* Year Field */}
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
            <Calendar size={16} className="text-purple-600" />
            Année de sortie
          </label>
          <input
            type="number"
            name="year"
            value={formData.year}
            onChange={handleChange}
            min={1900}
            max={2100}
            className={`w-full px-4 py-3 rounded-lg border transition-all duration-200 ${
              errors.year
                ? "border-red-300 bg-red-50 focus:border-red-500 focus:ring-2 focus:ring-red-200"
                : "border-gray-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-200"
            } outline-none`}
          />
          {errors.year && (
            <div className="flex items-center gap-2 text-red-600 text-sm">
              <AlertCircle size={14} />
              <span>{errors.year}</span>
            </div>
          )}
        </div>

        {/* Description Field */}
        <div className="space-y-2">
          <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
            <FileText size={16} className="text-purple-600" />
            Description
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Résumé du film, intrigue, thèmes abordés..."
            rows={4}
            className={`w-full px-4 py-3 rounded-lg border transition-all duration-200 resize-none ${
              errors.description
                ? "border-red-300 bg-red-50 focus:border-red-500 focus:ring-2 focus:ring-red-200"
                : "border-gray-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-200"
            } outline-none`}
          />
          {errors.description && (
            <div className="flex items-center gap-2 text-red-600 text-sm">
              <AlertCircle size={14} />
              <span>{errors.description}</span>
            </div>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-linear-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 shadow-md hover:shadow-lg mt-6"
        >
          <Plus size={20} />
          Ajouter le film
        </button>
      </form>
    </div>
  );
}
