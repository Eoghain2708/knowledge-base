class CategoriesController < ApplicationController
  # GET /categories
  def index
    @categories = Category.all

    render json: @categories
  end


  # POST /categories
  def create
    @category = Category.new(category_params)

    if @category.save
      render json: @category, status: :created
    else
      render json: @category.errors, status: :unprocessable_content
    end
  end


  # DELETE /categories/1
  def destroy
    @category = Category.find(params[:id])
    @category.destroy!
  end

  private

    # Only allow a list of trusted parameters through.
    def category_params
      params.expect(category: [ :name ])
    end
end
