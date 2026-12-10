import { Router } from 'express';
import { ArtistController } from '../controllers/artist';
import { validate } from '../middleware/validate.middleware';
import { artistZodSchema } from '../model/artist';

/**
 * @openapi
 * /artists:
 *   get:
 *     summary: List artists (public)
 *     tags: [Artists]
 *     security:
 *       - ApiKeyAuth: []
 *     responses:
 *       200:
 *         description: All artists
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items: { $ref: '#/components/schemas/Artist' }
 *       401: { description: 'Missing or invalid API key' }
 *   post:
 *     summary: Create an artist (login required)
 *     tags: [Artists]
 *     security:
 *       - ApiKeyAuth: []
 *         BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/ArtistInput' }
 *     responses:
 *       201: { description: 'Created' }
 *       400: { description: 'Validation failed' }
 *       401: { description: 'Missing, invalid or expired token' }
 * /artists/{id}:
 *   get:
 *     summary: Get one artist (public)
 *     tags: [Artists]
 *     security:
 *       - ApiKeyAuth: []
 *     parameters:
 *       - { in: path, name: id, required: true, schema: { type: string } }
 *     responses:
 *       200: { description: 'The artist' }
 *       400: { description: 'Invalid id' }
 *       404: { description: 'Not found' }
 *   put:
 *     summary: Update an artist (login required)
 *     tags: [Artists]
 *     security:
 *       - ApiKeyAuth: []
 *         BearerAuth: []
 *     parameters:
 *       - { in: path, name: id, required: true, schema: { type: string } }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/ArtistInput' }
 *     responses:
 *       200: { description: 'Updated' }
 *       400: { description: 'Validation failed or invalid id' }
 *       401: { description: 'Missing, invalid or expired token' }
 *       404: { description: 'Not found' }
 *   delete:
 *     summary: Delete an artist and all their albums (login required)
 *     tags: [Artists]
 *     security:
 *       - ApiKeyAuth: []
 *         BearerAuth: []
 *     parameters:
 *       - { in: path, name: id, required: true, schema: { type: string } }
 *     responses:
 *       200: { description: 'Deleted' }
 *       400: { description: 'Invalid id' }
 *       401: { description: 'Missing, invalid or expired token' }
 *       404: { description: 'Not found' }
 * /artists/{id}/albums:
 *   get:
 *     summary: Albums by one artist (public)
 *     tags: [Artists]
 *     security:
 *       - ApiKeyAuth: []
 *     parameters:
 *       - { in: path, name: id, required: true, schema: { type: string } }
 *     responses:
 *       200: { description: 'Albums by this artist' }
 *       400: { description: 'Invalid id' }
 *       404: { description: 'Artist not found' }
 */

const router = Router();
const controller = new ArtistController();

router.get('/', controller.getArtists);
router.get('/:id', controller.getArtistById);
router.get('/:id/albums', controller.getAlbumsByArtist);
router.post('/', validate(artistZodSchema), controller.createArtist);
router.put('/:id', validate(artistZodSchema), controller.updateArtist);
router.delete('/:id', controller.deleteArtist);

export default router;
