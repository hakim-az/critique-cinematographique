import { useState } from "react";
import {
  Trash2,
  Plus,
  X,
  Edit2,
  Film,
  User,
  Calendar,
  FileText,
} from "lucide-react";
import RatingStars from "./RatingStars";
import type { Movie } from "../types";

// props
interface IProps {
  movie: Movie;
  onAddReview: (movieId: number, review: string) => void;
  onRateMovie: (movieId: number, rating: number) => void;
  onDeleteMovie: (movieId: number) => void;
  onEditMovie: (movieId: number, updatedMovie: Partial<Movie>) => void;
}

export default function MovieCard({
  movie,
  onAddReview,
  onRateMovie,
  onDeleteMovie,
  onEditMovie,
}: IProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [reviewText, setReviewText] = useState("");
  const [editFormData, setEditFormData] = useState({
    title: movie.title,
    year: movie.year,
    director: movie.director,
    description: movie.description,
  });

  const handleAddReview = () => {
    if (reviewText.trim()) {
      onAddReview(movie.id, reviewText);
      setReviewText("");
      setIsModalOpen(false);
    }
  };

  const handleRate = (rating: number) => {
    onRateMovie(movie.id, rating);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setReviewText("");
  };

  const handleOpenEditModal = () => {
    setEditFormData({
      title: movie.title,
      year: movie.year,
      director: movie.director,
      description: movie.description,
    });
    setIsEditModalOpen(true);
  };

  const handleCloseEditModal = () => {
    setIsEditModalOpen(false);
  };

  const handleEditChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setEditFormData((prev) => ({
      ...prev,
      [name]: name === "year" ? Number(value) : value,
    }));
  };

  const handleSaveEdit = () => {
    if (
      editFormData.title.trim() &&
      editFormData.director.trim() &&
      editFormData.description.trim()
    ) {
      onEditMovie(movie.id, editFormData);
      setIsEditModalOpen(false);
    }
  };

  return (
    <>
      <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300 border border-gray-100">
        {/* Header */}
        <div className="bg-linear-to-r from-purple-600 to-indigo-600 px-6 py-4">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-white mb-1">
                {movie.title}
              </h2>
              <div className="flex items-center gap-4 text-purple-100 text-sm">
                <span className="flex items-center gap-1">
                  <svg
                    className="w-4 h-4"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M10 2a8 8 0 100 16 8 8 0 000-16zm1 11H9v-2h2v2zm0-4H9V5h2v4z" />
                  </svg>
                  {movie.year}
                </span>
                <span className="flex items-center gap-1">
                  <svg
                    className="w-4 h-4"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" />
                  </svg>
                  {movie.director}
                </span>
              </div>
            </div>
            <button
              onClick={() => onDeleteMovie(movie.id)}
              className="ml-4 p-2 rounded-lg bg-white/20 hover:bg-white/30 text-white transition-colors"
              title="Supprimer ce film"
            >
              <Trash2 size={18} />
            </button>
            <button
              onClick={handleOpenEditModal}
              className="ml-2 p-2 rounded-lg bg-white/20 hover:bg-white/30 text-white transition-colors"
              title="Modifier ce film"
            >
              <Edit2 size={18} />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-5">
          {/* Description */}
          <p className="text-gray-700 leading-relaxed">{movie.description}</p>

          {/* Rating */}
          <div className="flex items-center gap-3 py-3">
            <span className="text-sm font-medium text-gray-600">Note:</span>
            <RatingStars
              rating={movie.rating}
              onRatingChange={handleRate}
              interactive={true}
            />
            <span className="text-sm text-gray-500">({movie.rating}/5)</span>
          </div>

          {/* Reviews Section */}
          <div className="border-t border-gray-200 pt-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-800">
                Critiques
                <span className="ml-2 text-sm font-normal text-gray-500">
                  ({movie.reviews.length})
                </span>
              </h3>
            </div>

            {movie.reviews.length === 0 ? (
              <div className="text-center py-8 bg-gray-50 rounded-lg">
                <p className="text-gray-400 text-sm">
                  Aucune critique pour le moment
                </p>
              </div>
            ) : (
              <div className="space-y-3 max-h-64 overflow-y-auto pr-2">
                {movie.reviews.map((review, index) => (
                  <div
                    key={index}
                    className="bg-gray-50 rounded-lg p-4 border border-gray-100 hover:border-purple-200 transition-colors"
                  >
                    <div className="flex gap-3">
                      <div className="shrink-0 w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                        <span className="text-purple-600 text-xs font-semibold">
                          {index + 1}
                        </span>
                      </div>
                      <p className="text-gray-700 text-sm leading-relaxed flex-1">
                        {review}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Add Review Button */}
          <button
            onClick={() => setIsModalOpen(true)}
            className="w-full bg-linear-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-medium py-3 px-4 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
          >
            <Plus size={20} />
            Ajouter une critique
          </button>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full overflow-hidden animate-in">
            {/* Modal Header */}
            <div className="bg-linear-to-r from-purple-600 to-indigo-600 px-6 py-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-white">
                  Ajouter une critique
                </h3>
                <button
                  onClick={handleCloseModal}
                  className="p-1 hover:bg-white/20 rounded-lg transition-colors"
                >
                  <X className="text-white" size={20} />
                </button>
              </div>
              <p className="text-purple-100 text-sm mt-1">
                Partagez votre avis sur "{movie.title}"
              </p>
            </div>

            {/* Modal Content */}
            <div className="p-6">
              <textarea
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
                placeholder="Écrivez votre critique ici..."
                rows={6}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:ring-4 focus:ring-purple-100 outline-none transition-all duration-200 resize-none"
                autoFocus
              />

              {/* Modal Actions */}
              <div className="flex gap-3 mt-6">
                <button
                  onClick={handleCloseModal}
                  className="flex-1 px-4 py-3 border-2 border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Annuler
                </button>
                <button
                  onClick={handleAddReview}
                  disabled={!reviewText.trim()}
                  className="flex-1 px-4 py-3 bg-linear-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-medium rounded-lg transition-all duration-200 shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Publier
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Edit Movie Modal */}
      {isEditModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full overflow-hidden animate-in">
            {/* Modal Header */}
            <div className="bg-linear-to-r from-purple-600 to-indigo-600 px-6 py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white/20 rounded-lg">
                    <Edit2 className="text-white" size={20} />
                  </div>
                  <h3 className="text-xl font-bold text-white">
                    Modifier le film
                  </h3>
                </div>
                <button
                  onClick={handleCloseEditModal}
                  className="p-1 hover:bg-white/20 rounded-lg transition-colors"
                >
                  <X className="text-white" size={20} />
                </button>
              </div>
              <p className="text-purple-100 text-sm mt-1">
                Modifiez les informations de "{movie.title}"
              </p>
            </div>

            {/* Modal Content */}
            <div className="p-6 space-y-4">
              {/* Title Field */}
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
                  <Film size={16} className="text-purple-600" />
                  Titre du film
                </label>
                <input
                  type="text"
                  name="title"
                  value={editFormData.title}
                  onChange={handleEditChange}
                  className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-100 outline-none transition-all duration-200"
                />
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
                  value={editFormData.director}
                  onChange={handleEditChange}
                  className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-100 outline-none transition-all duration-200"
                />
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
                  value={editFormData.year}
                  onChange={handleEditChange}
                  min={1900}
                  max={2100}
                  className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-100 outline-none transition-all duration-200"
                />
              </div>

              {/* Description Field */}
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
                  <FileText size={16} className="text-purple-600" />
                  Description
                </label>
                <textarea
                  name="description"
                  value={editFormData.description}
                  onChange={handleEditChange}
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-100 outline-none transition-all duration-200 resize-none"
                />
              </div>

              {/* Modal Actions */}
              <div className="flex gap-3 mt-6">
                <button
                  onClick={handleCloseEditModal}
                  className="flex-1 px-4 py-3 border-2 border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Annuler
                </button>
                <button
                  onClick={handleSaveEdit}
                  disabled={
                    !editFormData.title.trim() ||
                    !editFormData.director.trim() ||
                    !editFormData.description.trim()
                  }
                  className="flex-1 px-4 py-3 bg-linear-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-medium rounded-lg transition-all duration-200 shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Enregistrer
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
