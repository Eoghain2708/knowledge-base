class Category < ApplicationRecord
  before_validation :generate_slug, on: :create
  validates :name, presence: true, uniqueness: true
  validates :slug, presence: true, uniqueness: true
  before_validation :normalize_name
  has_many :notes, dependent: :destroy


    private
    def normalize_name
      normalized = name.downcase
      self.name = normalized
    end

    def generate_slug
      return if name.blank?
      base_slug = name.parameterize
      slug = base_slug
      count = 2
      while Category.where.not(id: id).exists?(slug: slug)
        slug = "#{base_slug}-#{count}"
        count += 1
      end
      self.slug = slug
    end
end
