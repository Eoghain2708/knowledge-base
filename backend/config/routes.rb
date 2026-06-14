Rails.application.routes.draw do
  # Define your application routes per the DSL in https://guides.rubyonrails.org/routing.html

  # Reveal health status on /up that returns 200 if the app boots with no exceptions, otherwise 500.
  # Can be used by load balancers and uptime monitors to verify that the app is live.
  get "up" => "rails/health#show", as: :rails_health_check


  get "/api/categories",
  to: "categories#index"

  post "/api/categories",
  to: "categories#create"

  delete "/api/categories/:id",
  to: "categories#destroy"

  get "/api/categories/:category_name",
  to: "notes#index"

  get "/api/categories/:category_name/:slug",
  to: "notes#show"

  post "/api/categories/:category_name",
  to: "notes#create"

  patch "/api/categories/:category_name/:slug",
  to: "notes#update"

  delete "/api/categories/:category_name/:slug",
  to: "notes#destroy"

  get "/api/search",
  to: "notes#search"
end
