class NotesController < ApplicationController
  before_action :set_note, only: %i[ show update destroy ]
  before_action :set_category, except: [ :search ]
  def index
    @notes = @category.notes
    render json: @notes.as_json(only: %i[ id title content slug ])
  end


  def show
    render json: @note.as_json(only: %i[ id title content slug ])
  end


  def create
    @note = @category.notes.build(note_params)

    if @note.save
      render json: @note, status: :created
    else
      render json: @note.errors, status: :unprocessable_content
    end
  end



  def update
    if @note.update(note_params)
      render json: @note
    else
      render json: @note.errors, status: :unprocessable_content
    end
  end


  def destroy
    @note.destroy!
  end

  def search
    return render json: { error: "Query is required" }, status: :bad_request if params[:q].blank?
    embedding = OllamaEmbeddings.embed(params[:q])

    notes = Note.nearest_neighbors(
      :embedding,
      embedding,
      distance: "cosine"
    )

    if params[:category].present?
      category = Category.find_by(slug: params[:category])
      return render json: { error: "Category '#{params[:category]}' does not exist." }, status: :not_found unless category
      notes = notes.filter_by_category(category.id)
    end

    render json: notes.limit(10).includes(:category).as_json(
      only: [ :id, :title, :content, :slug ],
      include: {
        category: {
          only: [ :id, :name ]
        }
      }
    )
  end

  private
    # Use callbacks to share common setup or constraints between actions.
    def set_note
      @note = Note.find_by!(slug: params.expect(:slug))
    end

    # Only allow a list of trusted parameters through.
    def note_params
      params.expect(note: [ :title, :content ])
    end

    def set_category
      @category = Category.find_by!(slug: params[:category_name])
    end
end
