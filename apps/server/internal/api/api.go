package api

import (
	"template/internal/app"
	"template/internal/domain"

	"github.com/gorilla/mux"
)

type Routes struct {
	Root *mux.Router
	APIRoot *mux.Router

	Users *mux.Router // api/users
	User *mux.Router  // api/user

	RateLimit *mux.Router // api/rate-limit
}

type API struct {
	srv *app.Server
	BaseRoutes *Routes
}

func Init(srv *app.Server) (*API, error) {
	api := &API{
		srv: srv,
		BaseRoutes: &Routes{},
	}

	api.BaseRoutes.Root = srv.Router
	api.BaseRoutes.APIRoot = srv.Router.PathPrefix(domain.APIURLSuffix).Subrouter()	

	api.BaseRoutes.User = api.BaseRoutes.APIRoot.PathPrefix("/user").Subrouter()
	api.BaseRoutes.Users = api.BaseRoutes.APIRoot.PathPrefix("/users").Subrouter()
	api.BaseRoutes.RateLimit = api.BaseRoutes.APIRoot.PathPrefix("/rate-limit").Subrouter()

	// api.InitUser()

	return api, nil
}