package web

import (
	"net/http"
	"reflect"
	"runtime"
	"strings"
	"template/internal/app"
)

func GetHandlerName(h func(*Context, http.ResponseWriter, *http.Request)) string {
	handlerName := runtime.FuncForPC(reflect.ValueOf(h).Pointer()).Name()
	pos := strings.LastIndex(handlerName, ".")
	if pos != -1 && len(handlerName) > pos {
		handlerName = handlerName[pos+1:]
	}
	return handlerName
}

type Handler struct {
	Srv *app.Server
	HandleFunc func(*Context, http.ResponseWriter, *http.Request)
	HandlerName string
	RequireSession bool
	RequireCloudKey bool
	RequireRemoteClusterToken bool
	IsStatic bool
	IsLocal bool
}