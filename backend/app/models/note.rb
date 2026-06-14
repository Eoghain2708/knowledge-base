class Note < ApplicationRecord
  before_validation :generate_slug
  validates :content, presence: true
  validates :slug, presence: true, uniqueness: true
  validates :title, presence: true, uniqueness: true

  belongs_to :category

  after_commit :queue_embedding_generation, on: [ :create, :update ]

  has_neighbors :embedding

  scope :filter_by_category, ->(id) { where(category_id: id) }

  private
  def generate_slug
    return if title.blank?
    base_slug = title.parameterize
    slug = base_slug
    count = 2
    while Note.where.not(id: id).exists?(slug: slug)
      slug = "#{base_slug}-#{count}"
      count += 1
    end
    self.slug = slug
  end

  def queue_embedding_generation
    GenerateEmbeddingJob.perform_later(id)
  end
end
