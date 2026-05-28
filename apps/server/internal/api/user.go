package api

import (
	"net/http"
)

func (api *API) InitUser() {
	// api.BaseRoutes.Users.Handle("", createUser).Methods(http.MethodPost)
	// api.BaseRoutes.Users.Handle("", )
	
}

func createUser(w http.ResponseWriter, r *http.Request) {
	// var user model.User
	// if jsonErr := json.NewDecoder(r.Body).Decode(&user)
}