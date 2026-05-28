package web

import "template/internal/domain/request"

type Context struct {
	AppContext request.CTX
	Params *Params
	siteURLHeader string
}