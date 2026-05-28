package api

import (
	"net/http"
	"template/internal/web"
)

type Context = web.Context
type handlerFunc = func(*Context, http.ResponseWriter, *http.Request)

type APIHandlerOption string

func (api *API) APIHandler(h handlerFunc, opts ...APIHandlerOption) {
	// handler := &web.Handler{
	// 	Srv: api,
	// }
}