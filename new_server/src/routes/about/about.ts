import express, { Request, Response, NextFunction } from 'express';
import { getAllService, getActionById, getReactionById } from './about.query';

// import { MessageBuilder, RRType } from "@dnspect/dns-ts";
const dns = require("dns");
import os from 'os';
const router = express.Router();

router.get('/', async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const actionsInfo: any[] = await getAllService();
      const date: Date = new Date;
      let printable_date: string = date.toString();
      let data: { [key: string]: any } = {"client": {"host": "failed"}, "server": {"current_time": printable_date, "services": []}};
      let services: Object[] = [];
      for (var service of actionsInfo) {
        let name = service.service_name;
        let action = await getActionById(service.id);
        let reaction = await getReactionById(service.id);
        services.push({"name": name, "actions": action, "reaction": reaction})
      }
      data.server.services = services;
      const clientIp = req.headers['x-forwarded-for'] || req.socket.remoteAddress;
      dns.reverse(clientIp as string, (err: Error, hostnames: string) => {
      if (err || !hostnames.length) {
        data.client.host = os.hostname();
      } else {
        data.client.host = hostnames[0];
      }
      res.send(data);
    });
    } catch (error) {
      console.error('About GET error:', error);
      res.status(500).send(error);
    }
  });

export default router;