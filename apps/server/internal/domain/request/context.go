package request

import (
	"context"
	"template/internal/domain"
)

type Context struct {
	session domain.Session
	requestId string
	ipAddress string
	path string
	userAgent string
	xForwardedFor string
	acceptLanguage string
	context context.Context
}

func NewContext(ctx context.Context, requestId, ipAddress, path, userAgent, xForwardedFor, acceptLanguage string) *Context {
	return &Context{
		requestId: requestId,
		ipAddress: ipAddress,
		context: ctx,
		path: path,
		userAgent: userAgent,
		xForwardedFor: xForwardedFor,
		acceptLanguage: acceptLanguage,
	}
}

func (c *Context) clone() *Context {
	cCopy := *c
	return &cCopy
}

func (c *Context) Session() *domain.Session {
	return &c.session
}

func (c *Context) RequestId() string {
	return  c.requestId
}

func (c *Context) IPAddress() string {
	return c.ipAddress
}

func (c *Context) XForwardedFor() string {
	return c.xForwardedFor
}

func (c *Context) Path() string {
	return c.path
}

func (c *Context) UserAgent() string {
	return c.userAgent
}

func (c *Context) AcceptLanguage() string {
	return c.acceptLanguage
}

func (c *Context) Context() context.Context {
	return c.context
}

func (c *Context) WithSession(s *domain.Session) CTX {
	rctx := c.clone()
	if s == nil {
		rctx.session = domain.Session{}
	} else {
		rctx.session = *s
	}
	return rctx
}

func (c *Context) WithRequestId(s string) CTX {
	rctx := c.clone()
	rctx.requestId = s
	return rctx
}

func (c *Context) WithIPAddress(s string) CTX {
	rctx := c.clone()
	rctx.ipAddress = s
	return rctx
}

func (c *Context) WithXForwardedFor(s string) CTX {
	rctx := c.clone()
	rctx.xForwardedFor = s
	return rctx
}

func (c *Context) WithPath(s string) CTX {
	rctx := c.clone()
	rctx.path = s
	return rctx
}

func (c *Context) WithUserAgent(s string) CTX {
	rctx := c.clone()
	rctx.userAgent = s
	return rctx
}

func (c *Context) WithAcceptLanguage(s string) CTX {
	rctx := c.clone()
	rctx.userAgent = s
	return rctx
}

func (c *Context) WithContext(ctx context.Context) CTX {
	rctx := c.clone()
	rctx.context = ctx
	return rctx
}

type CTX interface {
	WithPath(string) CTX
	AcceptLanguage() string
	Session() *domain.Session
	IPAddress() string
	RequestId() string
	Path() string
	UserAgent() string
	WithIPAddress(string) CTX
	WithRequestId(string) CTX
	WithXForwardedFor(string) CTX
	WithUserAgent(string) CTX
	WithAcceptLanguage(string) CTX
}